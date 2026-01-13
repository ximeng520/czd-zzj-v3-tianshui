<template>
  <div class="flex justify-center gap-x-24 w-full">
    <!-- 返回按钮 -->
    <div
      v-if="isShowCancel"
      class="flex items-center cursor-pointer justify-center text-white text-5xl w-1/3 py-5 bg-[#4d7ff2] rounded-2xl shadow-2xl shadow-blue-500/100 transition-transform hover:animate-[shake-btn_0.5s_ease-in]"
      @click="onCancel"
    >
      {{ cancelText }}
    </div>

    <!-- 首页按钮 -->
    <div
      v-if="isShowConfirm"
      class="flex items-center cursor-pointer justify-center text-white text-5xl w-1/3 py-5 bg-[#55c6ef] rounded-2xl shadow-2xl shadow-[#55c6ef]/100 transition-transform hover:animate-[shake-btn_0.5s_ease-in]"
      @click="onConfirm"
    >
      {{ confirmText }}
    </div>
  </div>
</template>
<script setup lang="ts">

defineOptions({
  name: "HomeAndBackButton",
});
const props = defineProps({
  isShowCancel: {
    type: Boolean,
    default: true,
  },
  isShowConfirm: {
    type: Boolean,
    default: true,
  },
  cancelText: {
    type: String,
    default: "取消",
  },
  confirmText: {
    type: String,
    default: "确认",
  },
});
const emit = defineEmits(["cancel", "confirm"]);
function onCancel() {
  emit("cancel");
}
function onConfirm() {
  emit("confirm");
}
</script>