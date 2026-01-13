<template>
  <div class="content-no-footer">
    <BodyTitle :body-title="bodyTitle" :initial-seconds="60" />
    <!-- 动态渲染读卡组件 -->
    <component @read-success="readSuccess" @read-fail="readFail" :is="ReadCardComponent" />
  </div>
  <AlertMessage v-model:dialog-visible="dialogVisible" :message="message" @closeCallBack="goNext"/>
</template>

<script setup lang="ts">
import { ref } from "vue";
import router from "@/router";
import { useTerminalStore } from "@/stores";
import { getCardZyInfo } from "@/api";
import {
  BodyTitle,
  // ScanCard,
  YbFaceCard,
  IdCard,
  ScanYbCard,
  InputCard,
  // YbCard,
  AlertMessage
} from "@/components";
const terminalStore = useTerminalStore();
const bodyTitle = ref<string>("住院充值");
const cardType = ref<string>((router.currentRoute.value.query.cardType as string) || "1");
const message = ref("");
const dialogVisible = ref(false);

// 动态组件映射
const cardComponentMap = {
  "1": InputCard,
  "2": YbFaceCard,
  "3": IdCard,
  "4": ScanYbCard,
  // // "5": InputCard,
  // "6": YbCard,
};
console.log("cardType.value"+cardType.value);
const ReadCardComponent = cardComponentMap[cardType.value as keyof typeof cardComponentMap];

function readSuccess(cardInfo: Partial<ZyInfo>) {
  console.log("读卡成功", cardInfo);
  getCardZyInfo(cardInfo).then((res) => {
    console.log("读信息成功", res);
  //  terminalStore.updateUserCardInfo(res as UserCardInfo);
    // debugger
    // if (res.infoStatus === "0000") {
   
    // } else {
    //   debugger
    //   dialogVisible.value = true;
    //   message.value = res.infoStatusName || "读卡失败，请重试";
    // }
       router.push({
        path: "/hos/zycz/InputAmount", 
      });
  }).catch((err) => {
    dialogVisible.value = true;
    message.value = err.message || "读卡失败，请重试";
  })
}

function readFail(error: any) {
  console.log("读卡失败", error);
  message.value = error || "读卡失败，请重试";
  dialogVisible.value = true;
}

function goNext() {
  console.log(terminalStore.userCardInfo);
  router.push({
    path: "/", 
  });
}

defineOptions({
  name: "HosZyCardRead",
})
</script>

<style scoped></style>
