<template>
  <div id="base-hos">
    <IndexHead />
    <router-view />
    <ZzjFooter />
  </div>
</template>

<script lang="ts" setup>
import { ZzjFooter,IndexHead } from "@/components";
// import router from "@/router";
defineOptions({
  name: 'HosZyQdIndex',
  meta: {
    hideInTab: true,
    title: '住院首页',
  },
})
// function selectCard(card: any) {
//   console.log("选择的卡片类型:", card);
//   router.push({
//     path: "/hos/zycz/cardRead",
//     query: card,
//   });
// }
</script>

<style scoped>
</style>