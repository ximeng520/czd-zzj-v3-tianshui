<template>
  <div class="content-no-footer">
    <BodyTitle
      :body-title="`挂号选择医生-(${terminalStore.userCardInfo.bfXm})`"
      :initial-seconds="1800"
    />
    <DateSelect
      :defaultDate="pagePamrms.kssj"
      :dateList="dateList"
      @selctDate="selectDate"
    />
    <ContentTitle :title="`当前科室:${pagePamrms.ksmc}`" />
    <div class="flex gap-5 py-6 h-[calc(40vh)] flex-wrap overflow-y-auto">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="p-5 rounded-2xl shadow-2xl h-48 text-4xl flex flex-col justify-center items-center w-[calc(30%-20px)] bg-white active:bg-blue-500"
        @click="selectItem(item)"
      >
        <div></div>
        <div class="text-3xl text-gray-500 active:text-white">
          <div>
            <span class="text-5xl font-bold">{{ item.doctorName }}</span>
          </div>
          <div>
            <span>{{ item.doctorTitle }}</span>
          </div>
          <div class="text-4xl">
            <span>挂号费:</span>
            <span>{{ item.registerTotalFee }}</span>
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
import { getDateList, getDoctor } from "@/api";
import router from "@/router";
import {
  BodyTitle,
  ContentTitle,
  DateSelect,
  HomeAndBackButton,
  AlertMessage,
} from "@/components";
const terminalStore = useTerminalStore();
const dateList = ref([]);
const items = ref<any[]>([]);
const message = ref("");
const dialogVisible = ref(false);
const pagePamrms = ref<any>({});

function selectDate(item: any) {
  pagePamrms.value.kssj = item.ymd;
  getDoctor({
    kssj: pagePamrms.value.kssj,
    ksdm: pagePamrms.value.ksdm,
  })
    .then((res: any) => {
      items.value = res;
    })
    .catch((err: any) => {
      items.value = [];
      message.value = err.message;
      dialogVisible.value = true;
    });
}

function selectItem(item: any) {
  router.push({
    path: "/hos/gh/doctorTime",
    query: {
      kssj: pagePamrms.value.kssj,
      ksdm: pagePamrms.value.ksdm,
      ksmc: pagePamrms.value.ksmc,
      ysdm: item.doctorId,
      ysmc: item.doctorName,
    },
  });
}

onMounted(() => {
  pagePamrms.value = router.currentRoute.value.query;
  getDateList().then((res: any) => {
    dateList.value = res;
  });
});

defineOptions({
  name: "HosGhDoctor",
});
</script>

<style scoped></style>
