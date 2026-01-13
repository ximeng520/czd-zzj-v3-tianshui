<template>
  <div class="flex justify-center gap-x-24 w-full absolute bottom-5 left-0">
    <!-- 返回按钮 -->
    <div
      v-if="isShowBack"
      class="flex items-center cursor-pointer justify-center text-white text-5xl w-1/3 py-5 bg-[#43c08b] rounded-2xl shadow-2xl shadow-green-500/100 transition-transform hover:animate-[shake-btn_0.5s_ease-in]"
      @click="goBack"
    >
      返回
    </div>

    <!-- 首页按钮 -->
    <div
      v-if="isShowHome"
      class="flex items-center cursor-pointer justify-center text-white text-5xl w-1/3 py-5 bg-[#ec9929] rounded-2xl shadow-2xl shadow-yellow-500/100 transition-transform hover:animate-[shake-btn_0.5s_ease-in]"
      @click="goHome"
    >
      首页
    </div>
  </div>
</template>
<script setup lang="ts">
import router from "@/router";

defineOptions({
  name: "HomeAndBackButton",
});
const props = defineProps({
  isShowBack: {
    type: Boolean,
    default: true,
  },
  isShowHome: {
    type: Boolean,
    default: true,
  },
});
const emit = defineEmits(["goHome", "goBack"]);
function goHome() {
  emit("goHome");
  router.push("/");
}
function goBack() {
  emit("goBack");
  router.back();
}
</script>