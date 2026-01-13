<template>
  <div
    class="w-full pt-5 flex justify-between gap-10"
  >
    <div
      class="relative flex items-center w-[calc(50%-20px)] h-40 px-5 bg-[rgb(245,245,245,0.8)] rounded-2xl shadow-2xl transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
      v-for="(item, index) in getCardMenuList('lg', '01')"
      :key="index"
      @click="selectCard(item)"
    >
      <div>
        <img :src="item.imgUrl" alt="" class="w-full" />
      </div>
      <div class="absolute top-10 left-10 flex flex-col justify-center">
        <div class="text-4xl font-bold">{{ item.name }}</div>
        <div class="text-2xl">{{ item.des }}</div>
      </div>
    </div>
  </div>
  <div
    class="w-full flex flex-wrap justify-start pt-10 gap-10"
  >
    <div
      class="relative flex items-center w-[calc(50%-20px)] h-40 px-5 bg-[rgb(245,245,245,0.8)] rounded-2xl shadow-2xl transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
      v-for="(item, index) in getCardMenuList('sm', '01')"
      :key="index"
      @click="selectCard(item)"
    >
      <div>
        <img :src="item.imgUrl" alt="" class="w-40" />
      </div>
      <div class="absolute top-0 left-40 pl-5 h-40 flex justify-center flex-col">
        <div class="text-4xl font-bold">{{ item.name }}</div>
        <div class="text-2xl">{{ item.des }}</div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//import { defineEmits } from "vue";
import { useCardMenu } from "@/hooks";
const { getCardMenuList } = useCardMenu();

const emit = defineEmits(["selectCard"]);

function selectCard(item: any) {
  emit("selectCard", item);
}
defineOptions({
  name: "CardSelect",
});
</script>