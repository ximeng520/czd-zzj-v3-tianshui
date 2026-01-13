<template>
  <div
    class="flex justify-between bg-[#c4e7ff] shadow-md rounded-2xl"
  >
    <div class="flex justify-start p-5">
      <span
        class="text-5xl h-16 w-3 bg-[#00a1f2]"
      ></span>
      <span class="flex items-center pl-5 text-5xl text-[#1288f7]">
        {{ `${bodyTitle}` }}
      </span>
    </div>

    <div class="flex items-center justify-end" @click="goHome">
      <span
        class="text-red breath-animation text-6xl pr-5 text-orange-600"
        >{{ timeLeft }}
      </span>
      <span
        class="text-red text-6xl pr-5 text-[#1288f7]"
        >首页
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCountdown } from '@/hooks';

import router from '@/router';

defineOptions({
  name: 'BodyTitle',
});
const props = defineProps({
  bodyTitle: {
    type: String,
    default: '请选择卡片类型',
  },
  initialSeconds: {
    type: Number,
    default: 60,
  },
  isShowBack: {
    type: Boolean,
    default: true,
  },
  isShowHome: {
    type: Boolean,
    default: true,
  }
});
const emit = defineEmits(['goHome', 'goBack', 'timeFinish']);
function goHome() {
  emit('goHome');
  router.push('/');
}
// // function goBack() {
// //   emit('goBack');
// //   router.back();
// }

const { timeLeft } = useCountdown({
  initialSeconds: props.initialSeconds,
  onFinish: () => {
    console.log('倒计时结束');
    emit('timeFinish');
    goHome();
  },
});
</script>

<style scoped>
.head-img {
  overflow: hidden;
  border-radius: 28px;
}
</style>
