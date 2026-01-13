<template>
  <div class="content-no-footer">
    <BodyTitle :body-title="bodyTitle" :initial-seconds="1800" />
    <!-- 动态渲染读卡组件 -->
    <component @read-success="readSuccess" @read-fail="readFail" :is="ReadCardComponent" />
  </div>
  <AlertMessage v-model:dialog-visible="dialogVisible" :message="message" @closeCallBack="goNext"/>
</template>

<script setup lang="ts">
import { ref } from "vue";
import router from "@/router";
import { getUserCardInfo } from "@/api";
import { useTerminalStore } from "@/stores";
import {
  BodyTitle,
  ScanCard,
  YbFaceCard,
  IdCard,
  ScanYbCard,
  InputCard,
  YbCard,
  AlertMessage
} from "@/components";
const terminalStore = useTerminalStore();
const bodyTitle = ref<string>("建档" + router.currentRoute.value.query.name);
const cardType = ref<string>((router.currentRoute.value.query.cardType as string) || "1");
const message = ref("");
const dialogVisible = ref(false);

// 动态组件映射
const cardComponentMap = {
  "1": ScanCard,
  "2": YbFaceCard,
  "3": IdCard,
  "4": ScanYbCard,
  "5": InputCard,
  "6": YbCard,
};
console.log(cardType.value);
const ReadCardComponent = cardComponentMap[cardType.value as keyof typeof cardComponentMap];

function readSuccess(cardInfo: Partial<UserCardInfo>) {
  getUserCardInfo(cardInfo).then((res) => {
    terminalStore.updateUserCardInfo(res as UserCardInfo);
    if (res.infoStatus === "99") {
      router.push({
        path: "/hos/common/printMsg",
        query: {
          businessType: "01",
          //success: true,
          title: "电子健康卡信息",
          message: "电子健康卡获取成功",
        },
      });
    } else {
      dialogVisible.value = true;
      message.value = res.infoStatusName || "读卡失败，请重试";
    }
  }).catch((err) => {
    dialogVisible.value = true;
    message.value = err.message || "读卡失败，请重试";
  })
}

function goNext() {
  console.log(terminalStore.userCardInfo);
  router.push({
    path: "/hos/jkk/regCardInfo", 
  });
}

function readFail(error: any) {
  console.log("读卡失败", error);
  message.value = error || "读卡失败，请重试";
  dialogVisible.value = true;
}

defineOptions({
  name: "HosJkkCardRead",
})
</script>

<style scoped></style>
