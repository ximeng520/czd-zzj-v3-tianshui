<template>
  <div class="w-full">
    <div class="w-full flex items-center justify-center px-20 py-10">
      <input
        class="w-full h-24 text-4xl p-4 outline outline-4 text-yellow-600 outline-green-500 rounded-2xl focus:outline-4 focus:outline-blue-400"
        id="cardInput" name="cardInput" type="text" v-model="inputValue" ref="cardInputRef" @keyup.enter="readCard"
        @blur="handleBlur" placeholder="请刷您的健康卡" aria-label="请刷您的健康卡" />
    </div>
    <div class="w-full flex items-center justify-center">
      <img src="@/assets/hos/cardread/scanCard.png" alt="" class="w-11/12" />
    </div>
  </div>
  <HomeAndBackButton />
</template>
<script setup lang="ts">
import { ref, nextTick, onMounted } from "vue";
import { HosMessage } from "@/utils";
import { HomeAndBackButton } from "@/components";

const inputValue = ref("");
const cardInputRef = ref<HTMLInputElement | null>(null);

const emits = defineEmits(["readSuccess", "readFail"]);

const readCard = async () => {
  if (!inputValue.value) {
    HosMessage.showWarning("请扫描您的健康卡号码");
    return;
  }
  try {
    emits("readSuccess", {
      hmlx: "2",
      hm: inputValue.value,
      idType: "1",
      medtrtCertType: "02",
      mdtrtCertNo: "",
      cardSn: "",
      /**参保地医保区划 */
      insuplcAdmdvs: "",
    });
    inputValue.value = "";
  } catch (error: any) {
    inputValue.value = "";
    emits("readFail", error.message || "读取健康卡信息异常");
  }
};

// 自动聚焦函数
const focusInput = () => {
  if (cardInputRef.value) {
    cardInputRef.value.focus();
  }
};

// 页面加载后聚焦
onMounted(() => {
  // 使用 nextTick 确保 DOM 已渲染
  nextTick(() => {
    focusInput();
  });
});

// 【可选】防止用户点击其他地方导致失焦（实现“始终聚焦”）
const handleBlur = () => {
  // 延迟一点再聚焦，避免与点击事件冲突
  setTimeout(() => {
    focusInput();
  }, 10);
};

defineOptions({
  name: "ScanCard",
});
</script>

<style scoped></style>