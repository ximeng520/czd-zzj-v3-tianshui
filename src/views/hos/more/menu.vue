<template>
  <div class="content-no-footer">
    <div class="w-full h-10"></div>
    <div class="flex flex-wrap gap-10 bg-[rgba(245,245,245,0.3)] p-10">
      <div v-for="item in getMoreMenuList('more', '01')"  @click="goNext(item)"
        class="p-2 pb-4 w-[calc(25%-30px)] bg-gray-100 rounded-2xl shadow-2xl cursor-pointer transition-all duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]">
        <div class="w-full flex justify-center pt-8">
          <img :src="item.imgUrl" alt="icon" class="w-1/2" />
        </div>
        <div class="px-4 pb-4 text-center">
          <span class="text-gray-800 text-2xl font-medium">{{ item.name }}</span>
        </div>
      </div>
    </div>
    <HomeAndBackButton />
  </div>

</template>

<script setup>
import router from "@/router";
import { HomeAndBackButton } from "@/components";
import { useMoreMenu } from "@/hooks";


const { getMoreMenuList } = useMoreMenu();

defineOptions({
  name: "HosMoreMenu",
  meta: {
    hideInTab: true,
    title: "更多",
  },
});

function goBack() { }
function goHome() { }

function goNext(item) {
  router.push(item.nextPage);
}
</script>

<style scoped></style>