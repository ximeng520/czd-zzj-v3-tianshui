<template>
  <div class="content-no-footer">
    <BodyTitle
      :body-title="`挂号选择科室-(${terminalStore.userCardInfo.bfXm})`"
      :initial-seconds="1800"
    />
    <DateSelect :dateList="dateList" @selctDate="selectDate" />
    <SearchName
      :placeholder="`请输入科室名称`"
      @searchCallBack="searchCallBack"
    />
    <div class="flex gap-5 py-6 h-[calc(40vh)] flex-wrap overflow-y-auto">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="p-2 rounded-2xl shadow-2xl h-24 text-4xl flex flex-col justify-center items-center w-[calc(50%-10px)] bg-blue-100 active:bg-blue-500"
        @click="selectItem(item)"
      >
        <span class="font-bold text-gray-500 active:text-white">{{
          item.deptName
        }}</span>
      </div>
    </div>
  </div>
  <AlertMessage v-model:dialog-visible="dialogVisible" :message="message" />
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useTerminalStore } from "@/stores";
import { getDateList, getDutyDept } from "@/api";
import router from "@/router";
import { BodyTitle, SearchName, AlertMessage, DateSelect } from "@/components";
const terminalStore = useTerminalStore();
const dateList = ref([]);
const itemsAll = ref<any[]>([]);
const items = ref<any[]>([]);
const message = ref("");
const dialogVisible = ref(false);
const kssj = ref("");

function selectDate(item: any) {
  kssj.value = item.ymd;
  getDutyDept(item.ymd)
    .then((res: any) => {
      itemsAll.value = res;
      items.value = res;
    })
    .catch((err: any) => {
      message.value = err.message;
      dialogVisible.value = true;
    });
}

function selectItem(item: any) {
  router.push({
    path: "/hos/gh/doctor",
    query: {
      kssj: kssj.value,
      ksdm: item.deptId,
      ksmc: item.deptName,
    },
  });
}

function searchCallBack(val: string) {
  if (val) {
    items.value = items.value.filter((item: any) =>
      item.deptName.includes(val)
    );
  } else {
    items.value = itemsAll.value;
  }
}

onMounted(() => {
  getDateList().then((res: any) => {
    dateList.value = res;
  });
});

defineOptions({
  name: "HosGhDept",
});
</script>

<style scoped></style>
