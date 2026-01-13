<template>
  <div class="content-no-footer">
    <BodyTitle bodyTitle="医院介绍" :initialSeconds="1800" />
    <BusLevel2Menu type="hos" />
    <HomeAndBackButton @goBack="goBack" @goHome="goHome" />
  </div>
</template>

<script setup>
import { BodyTitle, HomeAndBackButton, BusLevel2Menu } from "@/components";
import router from "@/router";

defineOptions({
  name: "HosInfoMenu",
  meta: {
    hideInTab: true,
    title: "医院信息",
  },
});

function goToCardRead() {
  router.push({
    path: "/hos/gh/card",
  });
}
function goBack() {}
function goHome() {}
</script>

<style scoped></style>