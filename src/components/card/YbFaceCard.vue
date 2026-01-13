<template>
  <div class="w-full pt-20">
    <div class="flex items-center justify-center">
      <img src="@/assets/hos/cardread/scanYbFaceCard.png" alt="" class="w-11/12" />
    </div>
  </div>
  <HomeAndBackButton />
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import { CzdMedi, TaskScheduler } from "@/utils";
import { HomeAndBackButton } from "@/components";

const taskScheduler = new TaskScheduler({ parallelCount: 1 });
const emits = defineEmits(["readSuccess", "readFail"]);

onMounted(() => {
  taskScheduler.add(readCard, { delay: 1000 });
});
const readCard = async () => {
  CzdMedi.NationEcTransGetInfo({ "businessType": "01101" })
    .then((res) => {
      console.log("医保人脸认证返回值->", JSON.stringify(res));
      if (!res.success) {
        emits("readFail", res.message);
        return;
      }
    })
    .catch((err) => {
      emits("readFail", err.message || "人脸认证失败，请重试");
    });
};

defineOptions({
  name: "YbFaceCard",
});
</script>

<style scoped>
.head-img {
  overflow: hidden;
  border-radius: 28px;
}
</style>
