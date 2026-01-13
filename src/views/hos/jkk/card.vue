<template>
  <div class="content-no-footer">
    <BodyTitle bodyTitle="建档选卡" :initialSeconds="1800" />
    <CardSelect @selectCard="selectCard" />
    <HomeAndBackButton />
  </div>
</template>

<script lang="ts" setup>
import router from "@/router";
import { BodyTitle, HomeAndBackButton, CardSelect } from "@/components";

defineOptions({
  name: "HosJkkCard",
  meta: {
    hideInTab: true,
    title: "建档选卡",
  },
});

function selectCard(card: any) {
  console.log("选择的卡片类型:", card);
  router.push({
    path: "/hos/jkk/cardRead",
    query: card,
  });
}
</script>
