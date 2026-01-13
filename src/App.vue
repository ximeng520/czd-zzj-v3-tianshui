<script setup lang="ts">
import { useLoadingStore } from '@/stores'

const loadingStore = useLoadingStore()
</script>

<template>
  <div class="min-h-screen bg-gray-50 global-loading" 
    v-loading="loadingStore.isLoading" 
    element-loading-text="加载中...">
    <router-view />
  </div>
</template>

<style scoped>
</style>

<style>
/* 全局加载组件样式 */
.global-loading {
  /* 自定义加载遮罩颜色 */
  --el-loading-mask-background-color: rgba(0, 0, 0, 0.6);
  /* 自定义加载文字颜色 */
  --el-loading-text-color: #ffffff;
  /* 自定义加载动画颜色 */
  --el-color-primary: #409eff;
}

/* 自定义加载动画容器 - 确保居中 */
.global-loading .el-loading-spinner {
  width: 200px;
  height: 200px;
  /* 确保绝对居中 */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* 自定义GIF加载图标 */
.global-loading .el-loading-spinner {
  /* 移除默认图标 */
  &::before {
    content: '';
    display: block;
    width: 48px;
    height: 48px;
    margin: 0 auto 12px;
    /* 使用在线GIF图片资源 */
    background-image: url('https://i.gifer.com/ZKZg.gif');
    /* 或者使用本地GIF图片 - 示例（用户需要将自己的loading.gif放在src/assets/images/目录下） */
    /* background-image: url('@/assets/images/loading.gif'); */
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }
}

/* 加载文字样式 */
.global-loading .el-loading-text {
  font-size: 32px;
  font-weight: 500;
  margin-top: 16px;
  text-align: center;
}
</style>

