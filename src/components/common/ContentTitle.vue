<template>
  <div class="flex items-center justify-center px-4 py-2">
    <!-- 左侧：横线 + 反斜杠 -->
    <div class="flex items-center flex-1 min-w-0">
      <div class="flex-1 h-1 bg-blue-300"></div>
      <span class="shrink-0 text-2xl text-blue-600 ml-2">\\</span>
    </div>

    <!-- 中间标题 -->
    <span class="shrink-0 mx-10 text-3xl font-medium text-gray-800">{{ title }}</span>

    <!-- 右侧：斜杠 + 横线 -->
    <div class="flex items-center flex-1 min-w-0">
      <span class="shrink-0 text-2xl text-blue-600 mr-2">//</span>
      <div class="flex-1 h-1 bg-blue-300"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
});
defineOptions({
  name: "ContentTitle",
});
</script>