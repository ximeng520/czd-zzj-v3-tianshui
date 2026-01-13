<!-- 首页 -->
<template>
  <div id="base-hos">
    <IndexHead />
    <div class="content-no-footer">
      <div class="flex pt-6">
        <div class="pt-6 flex-1 h-full flex flex-col">
          <div
            v-for="item in getMenuList('left', '01')"
            @click="goNext(item)"
            class="w-full pr-3 mb-6 relative transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
          >
            <div>
              <img :src="item.imgUrl" alt="loading" class="w-full" />
            </div>
            <div class="absolute h-full top-0 left-8">
              <div
                :class="[
                  'flex flex-col',
                  item.items ? 'h-1/4 justify-end' : 'h-full justify-center',
                ]"
              >
                <span class="text-white text-4xl font-bold pl-2">{{
                  item.name
                }}</span>
                <span class="text-white text-1xl font-bold p-2">{{
                  item.des
                }}</span>
              </div>
              <template v-if="item.items">
                <div class="flex flex-col h-3/5 justify-center">
                  <div
                    v-for="subItem in item.items"
                    class="flex items-center py-1"
                  >
                    <span class="text-2xl text-white i-zmdi-caret-right"></span>
                    <span class="text-white text-2xl">{{ subItem }}</span>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
        <div class="pt-6 flex-1 h-full flex flex-col">
          <div
            v-for="item in getMenuList('right', '01')"
            class="w-full pl-3 mb-6 relative transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
            @click="goNext(item)"
          >
            <div>
              <img :src="item.imgUrl" alt="loading" class="w-full" />
            </div>
            <div class="absolute h-full top-0 left-8">
              <div
                :class="[
                  'flex flex-col',
                  item.items ? 'h-1/4 justify-end' : 'h-full justify-center',
                ]"
              >
                <span class="text-white text-4xl font-bold pl-2">{{
                  item.name
                }}</span>
                <span class="text-white text-1xl font-bold p-2">{{
                  item.des
                }}</span>
              </div>
              <template v-if="item.items">
                <div class="flex flex-col h-3/5 justify-center">
                  <div
                    v-for="subItem in item.items"
                    class="flex items-center py-1"
                  >
                    <span class="text-2xl text-white i-zmdi-caret-right"></span>
                    <span class="text-white text-2xl">{{ subItem }}</span>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
      <div class="flex justify-between gap-6 pt-6">
        <div
          v-for="item in getMenuList('foot', '01')"
          class="flex-1 bg-white rounded-xl shadow-sm hover:shadow-md cursor-pointer transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
          @click="goNext(item)"
        >
          <div class="w-full flex justify-center pt-8">
            <img :src="item.imgUrl" alt="icon" class="w-1/2" />
          </div>
          <div class="px-4 pb-4 text-center">
            <span class="text-gray-800 text-2xl">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ZzjFooter />
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { HosMessage } from "@/utils";
import { useTerminalStore } from "@/stores";
import { useIndexMenu } from "@/hooks";
import router from "@/router";
import { IndexHead, ZzjFooter } from "@/components";
const terminalStore = useTerminalStore();``

const { getMenuList } = useIndexMenu();

function goNext(item) {
  if (item.nextPage) {
    router.push(item.nextPage);
  } else {
    HosMessage.showMessage("功能暂未开放", "error");
  }
}

onMounted(() => {
  terminalStore.loginOut();
});

defineOptions({
  name: "HosIndex",
  meta: {
    hideInTab: true,
    title: "首页",
  },
});
</script>

<style scoped>
.foot {
  width: calc(20% - 12px);
  margin-top: 20px;
}
</style>