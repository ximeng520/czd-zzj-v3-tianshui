<script setup lang="ts">
import DateTextRef from "../common/DateTextRef.vue";
import { useTerminalStore } from "@/stores";
const terminalStore = useTerminalStore();

defineOptions({
  name: "ZzjFooter",
});
</script>

<template>
  <div
    class="footer-box-snow absolute bottom-0 left-0 w-full h-16 px-5 flex text-base font-bold justify-between"
  >
    <div class="h-16 w-1/3 text-left">
      <div class="leading-8">终端号:{{ terminalStore.terminalInfo?.terminalNo || "" }}</div>
      <div class="leading-8">操作员:{{ terminalStore.terminalInfo?.operator || "" }}</div>
    </div>
    <div class="h-16 w-1/3 grid place-items-center">
      V2.0 © GSCZD-YYT-2023
    </div>
    <div
      id="autoRefreshTime"
      class="h-16 w-1/3 text-right"
    >
      <DateTextRef />
    </div>
  </div>
</template>

<style scoped>
.footer-box-snow {
  box-shadow: 0 -4px 6px -1px rgba(0, 0, 0, 5%),
    0 -2px 4px -2px rgba(0, 0, 0, 5%);
}
</style>
