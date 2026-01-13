<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

// 定义组件选项
defineOptions({
  name: 'DateTextRef',
});

// 定义数据
const formattedDate = ref('');
const formattedTime = ref('');

// 格式化日期的函数
const formatTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const weekend = now.getDay();
  const weeks = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const week = weeks[weekend];
  formattedDate.value = `${year}-${month}-${day}  ${week}`;
  formattedTime.value = `${hours}:${minutes}:${seconds}`;
};

// 计数器和上次更新时间
let frameId: number | undefined;
let lastUpdate = 0;

// 动画回调函数
const animate = (timestamp: number) => {
  if (timestamp - lastUpdate >= 1000) {
    lastUpdate = timestamp;
    formatTime();
  }
  frameId = requestAnimationFrame(animate);
};

// 组件挂载时启动动画
onMounted(() => {
  lastUpdate = performance.now();
  formatTime(); // 初始化时立即执行一次
  frameId = requestAnimationFrame(animate);
});

// 组件卸载前清除动画
onBeforeUnmount(() => {
  if (frameId !== undefined) {
    cancelAnimationFrame(frameId);
  }
});
</script>

<template>
  <div class="flex h-full flex-col items-end">
    <div class="h-1/2">{{ formattedDate }}</div>
    <div class="h-1/2 text-2xl">{{ formattedTime }}</div>
  </div>
</template>

<style scoped>
/* 添加一些基本样式 */
</style>
