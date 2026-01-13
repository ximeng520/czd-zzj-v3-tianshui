<template>
  <div class="content-no-footer">
    <BodyTitle
      :body-title="`挂号选择就诊时段-(${terminalStore.userCardInfo.bfXm})`"
      :initial-seconds="1800"
    />
    <ContentTitle
      :title="`当前科室:${pagePamrms.ksmc}当前医生:${pagePamrms.ysmc}`"
    />
    <div class="flex gap-5 px-6 h-[calc(45vh)] flex-wrap overflow-y-auto">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="w-full pb-5"
      >
        <div class="flex justify-between items-center text-5xl">
          <span class="font-bold text-gray-500 active:text-white">{{
            item.noon
          }}</span>
          <span class="font-bold text-gray-500 active:text-white"
            >剩余{{ item.syhyCount }}</span
          >
        </div>
        <div class="flex gap-5 w-full flex-wrap">
          <div
            v-for="timeItem in item.timeList"
            :key="timeItem"
            @click="selectItem(timeItem)"
            class="w-[calc(34%-20px)] py-2 text-4xl flex flex-col justify-center items-center rounded-2xl shadow-2xl bg-blue-100 active:bg-blue-500"
          >
            <span>{{ timeItem.worktime }}</span>
            <span class="font-bold text-gray-500 active:text-white"
              >余号{{ timeItem.remainNum }}</span
            >
          </div>
        </div>
      </div>
    </div>
    <HomeAndBackButton />
  </div>
  <AlertMessage v-model:dialog-visible="dialogVisible" :message="message" />
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useTerminalStore } from "@/stores";
import { getDoctorTime } from "@/api";
import router from "@/router";
import {
  BodyTitle,
  ContentTitle,
  HomeAndBackButton,
  AlertMessage,
} from "@/components";
const terminalStore = useTerminalStore();
const items = ref<any[]>([]);
const message = ref("");
const dialogVisible = ref(false);
const pagePamrms = ref<any>({});

function selectItem(item: any) {
  router.push({
    path: "/hos/gh/selectPay",
    query: {
      ...pagePamrms.value,
      ...item,
    },
  });
}

onMounted(() => {
  pagePamrms.value = router.currentRoute.value.query;
  getDoctorTime({
    kssj: pagePamrms.value.kssj,
    ksdm: pagePamrms.value.ksdm,
    ysdm: pagePamrms.value.ysdm,
  })
    .then((res: any) => {
      items.value = res;
    })
    .catch((err: any) => {
      items.value = [];
      message.value = err.message;
      dialogVisible.value = true;
    });
});

defineOptions({
  name: "HosGhDoctorTime",
});
</script>

<style scoped></style>
