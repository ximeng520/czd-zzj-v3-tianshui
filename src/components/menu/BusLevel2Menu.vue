<template>
  <div class="bg-[rgb(245,245,245,0.3)] px-5 py-20 mt-5 rounded-2xl shadow-sm">
    <!-- 使用 transition-group 包裹整个列表 -->
    <transition-group
      name="el-zoom-in-center"
      tag="div"
      class="flex flex-wrap w-full gap-10"
    >
      <div
        v-for="item in getBusLevel2MenuList(type, '01')"
        :key="item.type || item.name"
        @click="goToNext(item)"
        :class="[
          'text-4xl cursor-pointer w-[calc(50%-20px)] p-10 text-white rounded-2xl flex  items-center shadow-2xl shadow-white/100 transition-transform hover:animate-[shake-btn_0.5s_ease-in]',
          item.class ? item.class : 'bg-[#f5f5f5]',
        ]"
      >
        <img :src="item.icon" alt="" class="w-20 h-20" />
        <div class="flex flex-col pl-5">
          <div>{{ item.name }}</div>
          <div class="text-2xl">{{ item.des }}</div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script lang="ts" setup>
import { useBusLevel2Menu } from "@/hooks";
import router from "@/router";

const props = defineProps({
  type: {
    type: String,
    default: "",
  },
  pageParms: {
    type: Object,
    default: () => {},
  },
});

const { getBusLevel2MenuList } = useBusLevel2Menu();

function goToNext(item: any) {
  router.push({
    path: item.nextPage,
    query: props.pageParms,
  });
}

defineOptions({
  name: "BusMenu",
  meta: {
    hideInTab: true,
    title: "业务二级菜单",
  },
});
</script>

<style scoped></style>
