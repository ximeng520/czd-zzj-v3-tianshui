<template>
  <div class="content-no-footer">
    <BodyTitle bodyTitle="挂号选择支付方式" :initialSeconds="60" />
    <BusLevel2Menu type="pay" :pageParms="pagePamrms" />
    <HomeAndBackButton @goBack="goBack" @goHome="goHome" />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { BodyTitle, HomeAndBackButton, BusLevel2Menu } from "@/components";
import router from "@/router";
const pagePamrms = ref<any>({});
onMounted(() => {
  pagePamrms.value = router.currentRoute.value.query;
  console.log(pagePamrms.value);
});
defineOptions({
  name: "HosGhSelectPay",
  meta: {
    hideInTab: true,
    title: "挂号选择支付方式",
  },
});
function goBack() {}
function goHome() {}
</script>

<style scoped></style>