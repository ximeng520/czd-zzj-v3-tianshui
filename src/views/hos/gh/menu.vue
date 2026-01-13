<template>
  <div class="content-no-footer">
    <BodyTitle bodyTitle="挂号菜单" :initialSeconds="1800" />
    <BusLevel2Menu type="gh" />
    <HomeAndBackButton @goBack="goBack" @goHome="goHome" />
  </div>
</template>

<script lang="ts" setup>
import { BodyTitle, HomeAndBackButton, BusLevel2Menu } from "@/components";
// import router from "@/router";

defineOptions({
  name: "HosGhMenu",
  meta: {
    hideInTab: true,
    title: "挂号菜单",
  },
});

// function goToCardRead() {
//   router.push({
//     path: "/hos/gh/card",
//   });
// }
function goBack() {}
function goHome() {}
</script>

<style scoped></style>