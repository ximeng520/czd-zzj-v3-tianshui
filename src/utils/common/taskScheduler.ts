/**
 * 任务调度器 - 完全类型安全、支持可取消任务、时间切片、优先级队列
 */

export enum TaskPriority {
  HIGH = 0,
  NORMAL = 1,
  LOW = 2,
}

interface BaseTaskOptions {
  priority?: TaskPriority;
  name?: string;
  onProgress?: (progress: { step: number; done: boolean }) => void;
}

interface AddTaskOptions extends BaseTaskOptions {
  delay?: number;
}

interface TaskContext {
  signal: AbortSignal;
  onProgress?: (progress: { step: number; done: boolean }) => void;
  name: string;
}

type SlicedGenerator =
  | ((ctx: TaskContext) => Iterator<any> | AsyncIterator<any>)
  | Iterator<any>
  | AsyncIterator<any>;

interface QueuedTaskItem<T> {
  id: number;
  name: string;
  task: () => Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: any) => void;
  priority: TaskPriority;
  controller: AbortController;
  isCancelled: boolean;
  enqueueTime: number;
}

export interface SchedulerStatus {
  isOpen: boolean;
  runningCount: number;
  pendingCount: number;
  parallelCount: number;
  totalTasks: number;
}

interface CancellablePromise<T> extends Promise<T> {
  cancel(reason?: string): void;
}

export class TaskScheduler {
  static Priority = TaskPriority;

  private parallelCount: number;
  private timeSlice: number;
  private runningCount: number;
  private queue: QueuedTaskItem<any>[];
  private isOpen: boolean;
  private taskIdCounter: number;
  private pendingTasks: Map<number, QueuedTaskItem<any>>;
  private isProcessing: boolean;
  private _statusListeners: ((status: SchedulerStatus) => void)[];

  constructor(
    options: {
      parallelCount?: number;
      autoStart?: boolean;
      timeSlice?: number;
    } = {}
  ) {
    const { parallelCount = 1, autoStart = true, timeSlice = 16 } = options;

    this.parallelCount = Math.max(1, parallelCount);
    this.timeSlice = Math.max(1, timeSlice);
    this.runningCount = 0;
    this.queue = [];
    this.isOpen = true;
    this.taskIdCounter = 0;
    this.pendingTasks = new Map();
    this.isProcessing = false;
    this._statusListeners = [];

    if (autoStart) {
      this.start();
    }
  }

  add<T = unknown>(
    task: (ctx: TaskContext) => Promise<T>,
    options: AddTaskOptions = {}
  ): CancellablePromise<T> {
    if (!this.isOpen) {
      return this._rejectTask(new Error("TaskScheduler is closed"));
    }

    if (typeof task !== "function") {
      return this._rejectTask(new Error("Task must be a function"));
    }

    const {
      delay = 0,
      priority = TaskPriority.NORMAL,
      name = `task-${++this.taskIdCounter}`,
      onProgress,
    } = options;

    const controller = new AbortController();
    let isCancelled = false;

    const wrappedTask = async (): Promise<T> => {
      if (isCancelled) {
        throw new Error(`Task "${name}" was cancelled`);
      }

      if (delay > 0) {
        await this._sleep(delay);
        if (isCancelled) {
          throw new Error(`Task "${name}" was cancelled`);
        }
      }

      const startTime = performance.now();
      try {
        return await task({ signal: controller.signal, onProgress, name });
      } finally {
        const duration = performance.now() - startTime;
        console.debug(`[Task] ${name} completed in ${duration.toFixed(2)}ms`);
      }
    };

    return this._enqueue(wrappedTask, {
      name,
      priority,
      controller,
      isCancelled,
    });
  }

  addSliced<T = unknown>(
    generator: SlicedGenerator,
    options: BaseTaskOptions = {}
  ): CancellablePromise<T> {
    if (!this.isOpen) {
      return this._rejectTask(new Error("TaskScheduler is closed"));
    }

    const {
      priority = TaskPriority.LOW,
      name = `sliced-task-${++this.taskIdCounter}`,
      onProgress,
    } = options;

    const controller = new AbortController();
    let isCancelled = false;

    const slicedTask = async (): Promise<T> => {
      if (isCancelled) {
        throw new Error(`Task "${name}" was cancelled`);
      }

      let iterator: Iterator<any> | AsyncIterator<any>;

      if (typeof generator === "function") {
        iterator = generator({ signal: controller.signal, onProgress, name });
      } else if (generator && typeof generator.next === "function") {
        iterator = generator;
      } else {
        throw new Error("Invalid generator: must be function or iterator");
      }

      let result: any;
      let done = false;
      let step = 0;

      while (!done && !isCancelled) {
        const startTime = performance.now();

        const iterResult = iterator.next(result);
        const resolvedIterResult =
          iterResult instanceof Promise ? await iterResult : iterResult;
        const { value, done: iterDone } = resolvedIterResult;

        // 安全处理 done
        done = iterDone === true || iterDone === false ? iterDone : false;

        if (!done && !isCancelled) {
          if (onProgress) {
            onProgress({ step: ++step, done: false });
          }

          const elapsed = performance.now() - startTime;
          if (elapsed > this.timeSlice) {
            await this._yieldToMain();
          }

          result = value;
        }
      }

      if (isCancelled) {
        throw new Error(`Task "${name}" was cancelled`);
      }

      if (onProgress) {
        onProgress({ step: step + 1, done: true });
      }

      return result;
    };

    return this._enqueue(slicedTask, {
      name,
      priority,
      controller,
      isCancelled,
    });
  }

  private _enqueue<T>(
    taskFn: () => Promise<T>,
    meta: {
      name: string;
      priority: TaskPriority;
      controller: AbortController;
      isCancelled: boolean;
    }
  ): CancellablePromise<T> {
    const { name, priority, controller, isCancelled } = meta;

    const taskItem: QueuedTaskItem<T> = {
      id: ++this.taskIdCounter,
      name,
      task: taskFn,
      resolve: () => {},
      reject: () => {},
      priority,
      controller,
      isCancelled,
      enqueueTime: Date.now(),
    };

    const promise = new Promise<T>((resolve, reject) => {
      taskItem.resolve = resolve;
      taskItem.reject = reject;
    });

    (promise as any).cancel = (reason = "Task cancelled by user") => {
      if (taskItem.isCancelled) return;

      taskItem.isCancelled = true;
      controller.abort(reason);

      const index = this.queue.findIndex((t) => t.id === taskItem.id);
      if (index > -1) {
        this.queue.splice(index, 1);
      }

      this.pendingTasks.delete(taskItem.id);
      taskItem.reject(new Error(reason));
      this._notifyStatusChange();
    };

    this._insertByPriority(taskItem);
    this.pendingTasks.set(taskItem.id, taskItem);
    this._schedule();

    return promise as CancellablePromise<T>;
  }

  private _insertByPriority(taskItem: QueuedTaskItem<any>): void {
    let low = 0;
    let high = this.queue.length - 1;
    let insertIndex = this.queue.length;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);

      if (mid >= this.queue.length || mid < 0) break;

      const currentTask = this.queue[mid];
      if (currentTask && currentTask.priority > taskItem.priority) {
        insertIndex = mid;
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }

    this.queue.splice(insertIndex, 0, taskItem);
  }

  private _schedule(): void {
    if (this.isProcessing) return;
    this.isProcessing = true;

    try {
      while (this.queue.length > 0 && this.runningCount < this.parallelCount) {
        const taskItem = this.queue.shift();

        if (!taskItem || taskItem.isCancelled) {
          if (taskItem) this.pendingTasks.delete(taskItem.id);
          continue;
        }

        this.runningCount++;

        Promise.resolve()
          .then(() => taskItem.task())
          .then((result) => taskItem.resolve(result))
          .catch((error) => {
            if (!taskItem.isCancelled) {
              taskItem.reject(error);
            }
          })
          .finally(() => {
            this.runningCount--;
            this.pendingTasks.delete(taskItem.id);
            this._notifyStatusChange();
            this._schedule();
          });
      }
    } finally {
      this.isProcessing = false;
    }
  }

  private _yieldToMain(): Promise<void> {
    return new Promise((resolve) => {
      const timeoutId = setTimeout(resolve, 50);

      if (typeof requestIdleCallback !== "undefined") {
        requestIdleCallback(
          () => {
            clearTimeout(timeoutId);
            resolve();
          },
          { timeout: 50 }
        );
      } else if (typeof MessageChannel !== "undefined") {
        const channel = new MessageChannel();
        channel.port1.onmessage = () => {
          clearTimeout(timeoutId);
          resolve();
        };
        channel.port2.postMessage(null);
      } else {
        setTimeout(resolve, 0);
      }
    });
  }

  private _sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private _rejectTask<T>(error: Error): CancellablePromise<T> {
    const p = Promise.reject(error) as CancellablePromise<T>;
    p.cancel = () => {};
    return p;
  }

  private _notifyStatusChange(): void {
    const status = this.getStatus();
    this._statusListeners.forEach((listener) => {
      try {
        listener(status);
      } catch (e) {
        console.error("Status change listener error:", e);
      }
    });
  }

  onStatusChange(callback: (status: SchedulerStatus) => void): () => void {
    this._statusListeners.push(callback);
    return () => {
      this._statusListeners = this._statusListeners.filter(
        (cb) => cb !== callback
      );
    };
  }

  start(): void {
    this.isOpen = true;
    this._schedule();
  }

  pause(): void {
    this.isOpen = false;
  }

  clear(): void {
    const cancelledTasks = [...this.queue];
    this.queue = [];

    for (const task of cancelledTasks) {
      if (task.isCancelled) continue;

      task.isCancelled = true;
      task.controller.abort("Queue cleared");
      task.reject(new Error("Task cancelled due to queue clear"));
      this.pendingTasks.delete(task.id);
    }

    this._notifyStatusChange();
  }

  cancelTask(taskName: string): void {
    const tasks = this.queue.filter((t) => t.name === taskName);
    for (const task of tasks) {
      if (task.isCancelled) continue;

      task.isCancelled = true;
      task.controller.abort(`Task "${taskName}" cancelled`);
      task.reject(new Error(`Task "${taskName}" was cancelled`));

      const index = this.queue.findIndex((t) => t.id === task.id);
      if (index > -1) {
        this.queue.splice(index, 1);
      }
      this.pendingTasks.delete(task.id);
    }

    this._notifyStatusChange();
  }

  async waitForAll(): Promise<void> {
    while (this.runningCount > 0 || this.queue.length > 0) {
      await this._sleep(10);
    }
  }

  getStatus(): SchedulerStatus {
    return {
      isOpen: this.isOpen,
      runningCount: this.runningCount,
      pendingCount: this.queue.length,
      parallelCount: this.parallelCount,
      totalTasks: this.runningCount + this.queue.length,
    };
  }

  async close(): Promise<void> {
    this.isOpen = false;
    this.clear();
    while (this.runningCount > 0) {
      await this._sleep(10);
    }
  }
}
