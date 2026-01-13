<template>
   <div id="base-hos">
    <div class="content-no-footer">
    <BodyTitle bodyTitle="选卡" :initialSeconds="60" />
    <FaceCardSelect @select-card="selectCard" />
    <HomeAndBackButton />
  </div>
  </div>
   
</template>

<script lang="ts" setup>
import {BodyTitle,HomeAndBackButton,FaceCardSelect } from "@/components";
import router from "@/router";
defineOptions({
  name: 'HosZyZdCardIndex',
  meta: {
    hideInTab: true,
    title: '住院首页',
  },
})
function selectCard(card: any) {
  console.log("选择的卡片类型:", card);
  router.push({
    path: "/hos/zycz/cardRead",
    query: { cardType: card } 
});
}
</script>

<style scoped>
</style>