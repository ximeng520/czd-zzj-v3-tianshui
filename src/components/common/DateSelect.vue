<template>
  <div class="bg-[rgb(245,245,245,0.5)] flex gap-5 py-6">
    <div
      v-for="(item, index) in dateList"
      :key="index"
      :class="[
        'flex-1 p-2 rounded-md flex flex-col items-center',
        selecteIndex === index
          ? 'bg-blue-500 text-white'
          : 'bg-[rgb(245,245,245,0.9)]',
      ]"
      @click="selectDate(item, index)"
    >
      <span
        :class="[
          'text-4xl py-2 font-bold',
          selecteIndex === index ? 'text-white' : 'text-gray-500',
        ]"
        >{{ item.week }}</span
      >
      <span class="text-4xl py-2 font-bold">{{ item.md }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from "vue";
const props = defineProps({
  defaultDate: {
    type: String,
    default: "",
  },
  dateList: {
    type: Array as () => any[],
    default: [],
  },
});
const emit = defineEmits(["selctDate"]);
const selecteIndex = ref<number>(0);

watch(
  () => props.dateList,
  (newVal) => {
    if (newVal.length && props.defaultDate) {
      selecteIndex.value = newVal.findIndex((item: any) => item.ymd === props.defaultDate);
    }
    selectDate(newVal[selecteIndex.value], selecteIndex.value);
  }
);

function selectDate(item: any, index: number) {
  selecteIndex.value = index;
  emit("selctDate", item);
}
defineOptions({
  name: "DateSelect",
});
</script>
