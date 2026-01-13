<template>
  <div class="w-full pt-20">
    <div class="flex items-center justify-center">
      <img src="@/assets/hos/cardread/ybCard.png" alt="" class="w-11/12" />
    </div>
  </div>
  <HomeAndBackButton @goHome="goHome" @goBack="goBack" />
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import { CzdTools, CzdMedi, TaskScheduler } from "@/utils";
import { HomeAndBackButton } from "@/components";

const taskScheduler = new TaskScheduler({ parallelCount: 1 });
const emits = defineEmits(["readSuccess", "readFail"]);

onMounted(() => {
  taskScheduler.add(readCard, { delay: 1000 });
});

onMounted(() => {
  startRead();
});

const startRead = async () => {
  const checkCardResult = CzdTools.CheckCardReader();
  if (!checkCardResult.success) {
    emits("readFail", checkCardResult.message);
    return;
  }
  const startReadResult = CzdMedi.StartReadSSCardAsyn();
  if (!startReadResult.success) {
    emits("readFail", startReadResult.message);
    return;
  }

  taskScheduler.add(() => readCard(), { delay: 1000 });

};

const readCard = async () => {
  //{"success":true,"message":"请求成功","data":{"Address":"甘肃省临洮县八里铺镇宿郑家坪村宿家坪社67号","Born":"19960108","EngName":"","GrantDept":"临洮县公安局","IDCardNo":"622427199601080414","Name":"宿志龙","Nation":"汉族","PassID":"","PhotoFileName":"","ReturnCode":"00","Sex":"男","Type":"0","UserLifeBegin":"20250711","UserLifeEnd":"20450711","reserved":""}}
  const queryResult = await CzdMedi.QueryCardReadAsyn();
  console.log("queryResult", JSON.stringify(queryResult));
  if (!queryResult.success) {
    if (taskScheduler.getStatus().isOpen) {
      taskScheduler.add(() => readCard(), { delay: 1000 });
    }
    return;
  }
  CzdMedi.StopReadCardAsyn();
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
    address: data.Address,
    medtrtCertType: "02",
    mdtrtCertNo: data.IDCardNo,
    cardSn: "",
    /**参保地医保区划 */
    insuplcAdmdvs: "",
  });
};

async function goHome() {
  await taskScheduler.close();
  CzdMedi.StopReadCardAsyn();
}

async function goBack() {
  await taskScheduler.close();
  CzdMedi.StopReadCardAsyn();
}

defineOptions({
  name: "YbCard",
});
</script>

<style scoped>
.head-img {
  overflow: hidden;
  border-radius: 28px;
}
</style>
