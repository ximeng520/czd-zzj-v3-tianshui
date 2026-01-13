<template>
  <div class="w-full pt-20">
    <div class="flex items-center justify-center">
      <img src="@/assets/hos/cardread/scanYbCard.png" alt="" class="w-11/12" />
    </div>
  </div>
  <HomeAndBackButton />
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import { HomeAndBackButton } from "@/components";
import { CzdMedi, TaskScheduler } from "@/utils";
const taskScheduler = new TaskScheduler({ parallelCount: 1 });

const emits = defineEmits(["readSuccess", "readFail"]);

onMounted(() => {
  taskScheduler.add(readCard, { delay: 1000 });
});

const readCard = async () => {
  CzdMedi.NationEcTrans({})
    .then((res) => {
      if (!res.success) {
        emits("readFail", res.message);
        return;
      }
      //{"success":true,"message":"返回成功0000","data":{"code":0,"data":{"authNo":null,"bindAuthCode":null,"birthday":null,"chnlId":"1DBHJRS5I01E0F34A8C00000B959FA87","defPayChnlId":null,"ecIndexNo":"DEC7EBEF6A97EE3609135291449CD925","ecQrCode":"4243964666241479475201620000","ecToken":"620000ecdnbc52a4k50100007f0000451ee9a8","email":null,"gender":null,"idNo":"622427199601080414","idType":"01","insuOrg":"620102","latlnt":null,"masterIdNo":null,"masterIdType":null,"masterUserName":null,"nationality":null,"showCodeType":null,"signCntrNo":null,"signFlag":null,"userName":"宿志龙"},"message":"成功","orgId":"H62042100076"}}
      const { data = {}, message = "电子医保凭证解码失败,请重试!" } = res;
      if (data.code !== 0) {
        console.log("电子医保读卡失败->", message);
      }
      console.log("电子医保返回值->", JSON.stringify(res));
      emits("readSuccess", {
        hm: data.idNo,
        hmlx: "1",
        brSfz: data.idNo,
        bfXm: data.userName,
        sex: data.gender || "",
        nation: data.nationality || "",
        birthDay: (data.birthday || "").replaceAll("-", ""),
        medtrtCertType: "01",
        mdtrtCertNo: data.ecToken,
        cardSn: "",
        /**参保地医保区划 */
        insuplcAdmdvs: data.insuOrg,
        idType: data.idType,
        address: "",
      });
    })
    .catch((err) => {
      console.log("电子医保读卡失败->", err);
      emits("readFail", err);
    });
};

defineOptions({
  name: "ScanYbCard",
});
</script>

<style scoped></style>