// composables/useCountdown.ts
import { computed, onMounted, onUnmounted, ref } from 'vue';

export interface UseCountdownOptions {
  initialSeconds?: number; // 默认 180 秒
  onFinish?: () => void; // 倒计时结束回调函数
}

export const useCountdown = ({
  initialSeconds = 180,
  onFinish,
}: UseCountdownOptions = {}) => {
  const timeLeft = ref(initialSeconds);
  const isActive = ref(false);
  let interval: null | number = null;

  // 暂停倒计时
  const pause = () => {
    if (interval !== null) {
      window.clearInterval(interval);
      interval = null;
    }
    isActive.value = false;
  };

  // 开始倒计时
  const start = () => {
    if (!isActive.value && timeLeft.value > 0) {
      isActive.value = true;
      interval = window.setInterval(() => {
        timeLeft.value -= 1;
        if (timeLeft.value <= 0) {
          pause();
          onFinish?.(); // ✅ 倒计时结束时调用回调
        }
      }, 1000);
    }
  };

  // 重置倒计时
  const reset = (newTime?: number) => {
    pause();
    const time = newTime ?? initialSeconds;
    timeLeft.value = time;
  };

  // 自动清理定时器
  onUnmounted(() => {
    if (interval !== null) {
      window.clearInterval(interval);
    }
  });

  onMounted(() => {
    reset();
    start();
  });

  // 格式化为 MM:SS
  const formattedTime = computed(() => {
    const minutes = Math.floor(timeLeft.value / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (timeLeft.value % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  });

  return {
    timeLeft, // 剩余秒数（ref）
    formattedTime, // 格式化时间 MM:SS（computed）
    isActive, // 是否正在运行（ref）
    start, // 开始
    pause, // 暂停
    reset, // 重置
  };
};
