<template>
  <div class="flex items-center justify-center px-4 py-2">
    <div class="text-2xl font-bold">{{ title }}</div>
    <div class="ml-4">
      <img v-if="qrCodeUrl" :src="qrCodeUrl" alt="QR Code" class="w-[60vw]" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
// @ts-ignore
import QRCode from "qrcode";
const props = defineProps({
  qrcodeText: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    default: "",
  },
});
const qrCodeUrl = ref<string>("");

watch(
  () => props.qrcodeText,
  async (newVal) => {
    if (newVal) {
      try {
        // 生成 Data URL（base64 图片）
        const url = await QRCode.toDataURL(newVal, {
          width: 240, // 二维码尺寸（像素）
          margin: 2, // 白边宽度
          errorCorrectionLevel: "M", // 容错级别：L/M/Q/H
        });
        qrCodeUrl.value = url;
      } catch (err) {
        console.error("生成二维码失败:", err);
      }
    }
  }
);
defineOptions({
  name: "ScanQrcode",
});
</script>
