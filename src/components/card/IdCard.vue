<template>
  <div class="w-full pt-20">
    <div class="flex items-center justify-center">
      <img src="@/assets/hos/cardread/idCard.png" alt="" class="w-11/12" />
    </div>
  </div>
  <HomeAndBackButton @goHome="goHome" @goBack="goBack" />
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import { CzdIdCard, TaskScheduler } from "@/utils";
import { HomeAndBackButton } from "@/components";

const taskScheduler = new TaskScheduler({ parallelCount: 1 });

const emits = defineEmits(["readSuccess", "readFail"]);

onMounted(() => {
  startRead();
});

const startRead = async () => {
  const checkCardResult = CzdIdCard.CheckIdCardReader();
  if (!checkCardResult.success) {
    emits("readFail", checkCardResult.message);
    return;
  }
  const startReadResult = CzdIdCard.StartReadIDCardAsyn();
  if (!startReadResult.success) {
    emits("readFail", startReadResult.message);
    return;
  }
  taskScheduler.add(() => readCard(), { delay: 1000 });
};

const readCard = async () => {
  //{"success":true,"message":"请求成功","data":{"Address":"甘肃省临洮县八里铺镇宿郑家坪村宿家坪社67号","Born":"19960108","EngName":"","GrantDept":"临洮县公安局","IDCardNo":"622427199601080414","Name":"宿志龙","Nation":"汉族","PassID":"","PhotoFileName":"","ReturnCode":"00","Sex":"男","Type":"0","UserLifeBegin":"20250711","UserLifeEnd":"20450711","reserved":""}}
  const queryResult = await CzdIdCard.QueryIDCardAsyn();
  console.log("queryResult", JSON.stringify(queryResult));
  if (!queryResult.success) {
    if (taskScheduler.getStatus().isOpen) {
      taskScheduler.add(() => readCard(), { delay: 1000 });
    }
    return;
  }
  CzdIdCard.StopReadIDCardAsyn();
  const data = queryResult.data;
  emits("readSuccess", {
    hm: data.IDCardNo,
    hmlx: "1",
    brSfz: data.IDCardNo,
    bfXm: data.Name,
    sex: data.Sex,
    nation: data.Nation,
    birthDay: (data.Born || "").replaceAll("-", ""),
    idType: data.Type,
    medtrtCertType: "02",
    mdtrtCertNo: data.IDCardNo,
    cardSn: "",
    /**参保地医保区划 */
    insuplcAdmdvs: "",
    address: data.Address,
  });
};

async function goHome() {
  await taskScheduler.close();
  CzdIdCard.StopReadIDCardAsyn();
}

async function goBack() {
  await taskScheduler.close();
  CzdIdCard.StopReadIDCardAsyn();
}

defineOptions({
  name: "IdCard",
});
</script>

<style scoped>
.head-img {
  overflow: hidden;
  border-radius: 28px;
}
</style>
