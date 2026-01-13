<template>
  <el-dialog
    v-if="dialogVisible"
    top="calc(50vh)"
    :model-value="visible"
    class="bg-[rgba(255,255,255,0.9)] rounded-3xl"
    width="70%"
    :transition="transition"
    :show-close="false"
    @update:model-value="handleUpdate"
  >
    <template #title>
      <div
        class="w-full flex justify-between items-center border-b border-blue-400 pt-5 pb-7"
      >
        <div class="text-5xl">{{ title }}</div>
        <div @click="close" class="text-5xl text-orange-500">
          {{ timeLeft }}<span class="text-2xl text-amber-300">关闭</span>
        </div>
      </div>
    </template>
    <div class="dialog-content">
      <slot>
        <div class="text-4xl flex justify-center items-center min-h-40">
          {{ message }}
        </div>
      </slot>
    </div>
    <template #footer>
      <div class="flex justify-center gap-x-24 w-full pb-5">
        <!-- 首页按钮 -->
        <div
          class="flex items-center cursor-pointer justify-center text-white text-5xl w-1/3 py-5 bg-[#67c6f2] rounded-2xl shadow-2xl shadow-[#67c6f2]/100 transition-transform hover:animate-[shake-btn_0.5s_ease-in]"
          @click="close"
        >
          确认
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { useCountdown } from "@/hooks";
const props = defineProps({
  initialSeconds: {
    // 倒计时时间，单位秒
    type: Number,
    default: 10,
  },
  title: {
    // 弹窗标题
    type: String,
    default: "系统提示",
  },
  message: {
    // 弹窗显示的消息内容
    type: String,
    default: "这是一条系统提示消息",
  },
  dialogVisible: {
    // 是否显示弹窗
    type: Boolean,
    default: false,
  },
  transition: {
    // 弹窗动画过渡效果
    type: String,
    default: "dialog-bounce",
  },
});
// 定义事件，用于通知父组件弹窗关闭
const emit = defineEmits(["update:dialogVisible", "closeCallBack"]);
const { timeLeft, reset, start, pause } = useCountdown({
  initialSeconds: props.initialSeconds,
  onFinish: () => {
    close();
    emit("closeCallBack");
  },
});

// 内部状态，响应 prop 变化
const visible = ref(props.dialogVisible);

// 监听外部 prop 变化（比如父组件强制关闭）
watch(
  () => props.dialogVisible,
  (newVal) => {
    console.log("dialogVisible 变化:", newVal);
    if (newVal) {
      reset();
      start();
    }else{
      reset();
      pause();
    }
    visible.value = newVal;
  }
);

// 处理 Dialog 关闭（点击遮罩、ESC 等）
const handleUpdate = (val: boolean) => {
  visible.value = val;
  emit("update:dialogVisible", val);
};

// 点击“确定”按钮关闭
const close = () => {
  visible.value = false;
  emit("update:dialogVisible", false);
  emit("closeCallBack");
};

onMounted(() => {
  reset();
  pause();
});
</script>

<style scoped></style>

<style>
.custom-transition-dialog {
  background-color: rgba(255, 255, 255, 0.5);
}
/* 你的动画样式保持不变 */
.dialog-bounce-enter-active,
.dialog-bounce-leave-active,
.dialog-bounce-enter-active .el-dialog,
.dialog-bounce-leave-active .el-dialog {
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.dialog-bounce-enter-from,
.dialog-bounce-leave-to {
  opacity: 0;
}

.dialog-bounce-enter-from .el-dialog,
.dialog-bounce-leave-to .el-dialog {
  transform: scale(0.3) translateY(-50px);
  opacity: 0;
}
</style>