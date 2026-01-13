<template>
  <div class="content-no-footer">
    <BodyTitle bodyTitle="扫码支付" :initialSeconds="1980" />
    <ScanQrcode :qrcodeText="payOrder.qrCode" />
    <HomeAndBackButton @goBack="goBack" @goHome="goHome" />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { PaymentUtil } from "@/api";
import { BodyTitle, HomeAndBackButton, ScanQrcode } from "@/components";
import router from "@/router";
const pagePamrms = ref<any>({});
const payOrder = ref<any>({});

function pay() {
  PaymentUtil.pay({
    payType: "OFFLINE_QRCODE",
    transAmount: '1',
  })
    .then((res) => {
      payOrder.value = res;
      return PaymentUtil.queryOrder(res.referenceNo || "", res.bankOrderNo,()=>{
        console.log("查询订单失败，3秒后重试");
      });
    })
    .then((res) => {
      console.log(res);
    })
    .catch((err) => {
      console.log(err);
    });
}

onMounted(() => {
  pagePamrms.value = router.currentRoute.value.query;
  pay();
});

defineOptions({
  name: "HosGhScanPay",
  meta: {
    hideInTab: true,
    title: "扫码支付",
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
