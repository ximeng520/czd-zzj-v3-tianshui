export class Common {
  static isEmpty(obj: any): boolean {
    return obj === undefined || obj === null || obj === "";
  }

  static isNotEmpty(obj: any): boolean {
    return !this.isEmpty(obj);
  }

  static isJson(str: any): boolean {
    try {
      if (typeof str === "object") {
        return true;
      }
      JSON.parse(str);
      return true;
    } catch (error) {
      return false;
    }
  }
  static nextMeId = (prefix: string = "", suffix: string = "") => {
    const date = new Date();
    const time = date.toISOString().replace(/\D/g, "").slice(0, 14); // YYYYMMDDHHMMSS
    const rand = Math.random().toString(36).slice(2, 5).padEnd(3, "0"); // 3位随机字母/数字
    return prefix + time + date.getTime() + rand + suffix;
  };
  static nextMediId = (suffix: string) => {
    const time = new Date().toISOString().replace(/\D/g, "").slice(0, 14); // YYYYMMDDHHMMSS
    const rand = Math.random().toString(36).slice(2, 5).padEnd(3, "0"); // 3位随机字母/数字
    return time + rand + suffix;
  };
  /**
   * 防抖函数：在最后一次调用后延迟执行
   * @param fn 回调函数
   * @param wait 延迟毫秒数
   * @param immediate 是否立即执行（首次触发时）
   * @returns 可被调用的防抖函数
   */
  static debounce<T extends (...args: any[]) => any>(
    fn: T,
    wait: number = 500,
    immediate: boolean = true
  ) {
    let timeout: ReturnType<typeof setTimeout> | null = null;

    return function (this: any, ...args: Parameters<T>) {
      const callNow = immediate && !timeout;
      if (timeout) clearTimeout(timeout);

      timeout = setTimeout(() => {
        timeout = null;
        if (!immediate) fn.apply(this, args);
      }, wait);

      if (callNow) fn.apply(this, args);
    };
  }

  /**
   * 节流函数：固定时间间隔内最多执行一次
   * @param fn 回调函数
   * @param wait 时间间隔（毫秒）
   * @param trailing 是否在尾部执行（默认 true）
   * @returns 可被调用的节流函数
   */
  static throttle<T extends (...args: any[]) => any>(
    fn: T,
    wait: number = 500,
    trailing = true
  ) {
    let inThrottle = false;
    let lastArgs: Parameters<T> | null = null;
    let lastThis: any;

    const trailingFn = () => {
      if (lastArgs && trailing) {
        fn.apply(lastThis, lastArgs);
        lastArgs = null;
        lastThis = null;
      }
      inThrottle = false;
    };

    return function (this: any, ...args: Parameters<T>) {
      lastArgs = args;
      lastThis = this;

      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(trailingFn, wait);
      }
    };
  }
}
