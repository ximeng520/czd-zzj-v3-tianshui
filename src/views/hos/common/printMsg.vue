<template>
  <div class="content-no-footer">
    <BodyTitle :bodyTitle="bodyTitle" :initialSeconds="10" />
    <div
      class="flex flex-wrap justify-center relative items-center animate-scale-rotate"
    >
      <img
        src="@/assets/hos/print/success.png"
        alt="打印成功动画"
        class="w-full mt-[-104px]"
        v-if="success"
      />
      <img
        src="@/assets/hos/print/error.png"
        alt="打印失败动画"
        class="w-full mt-[-104px]"
        v-else
      />
    </div>
    <div
      class="w-full absolute left-0 bottom-[20%] text-center text-5xl font-bold text-[#3d52f6]"
    >
      {{ message }}
    </div>
    <HomeAndBackButton />
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import router from "@/router";
import { TaskScheduler, CzdPrint } from "@/utils";
import { getPrintMsg } from "@/api";
import { BodyTitle, HomeAndBackButton } from "@/components";

// 辅助函数：将查询参数转换为字符串
const queryToString = (queryValue: any): string | undefined => {
  if (typeof queryValue === 'string') {
    return queryValue;
  }
  if (Array.isArray(queryValue)) {
    return queryValue[0];
  }
  return undefined;
};

// 辅助函数：将查询参数转换为布尔值
const queryToBoolean = (queryValue: any): boolean => {
  const strValue = queryToString(queryValue);
  return strValue?.toLowerCase() === 'true';
};

// 修复类型转换错误
const success = ref(queryToBoolean(router.currentRoute.value.query.success));
const bodyTitle = ref(queryToString(router.currentRoute.value.query.title) || "打印结果");
const message = ref(queryToString(router.currentRoute.value.query.message) || "打印成功");
const taskScheduler = new TaskScheduler();

onMounted(async () => {
  if (success.value) {
    const businessType = queryToString(router.currentRoute.value.query.businessType);
    if (!businessType) {
      message.value = "参数错误";
      return;
    }
    const res = await getPrintMsg(businessType);
    taskScheduler.add(
      async () => {
        if (!businessType) {
          message.value = "参数错误";
          return;
        }
        CzdPrint.PrintLines(res.receiptContent).then((printSuccess) => {
          if (printSuccess) {
            message.value = "打印成功";
          } else {
            message.value = "打印失败";
          }
        })
        .catch((err) => {
          console.error("打印失败：", err);
          message.value = "打印失败：" + (err.message || err);
        });
      },
      {
        delay: 1000,
      }
    );
  }
});

defineOptions({
  name: "HosPrintMsg",
  meta: {
    hideInTab: true,
    title: "打印结果",
  },
});
</script>

<style scoped>
/* src/assets/styles/animations.css */
@keyframes scale-rotate {
  0% {
    transform: scale(0.1) rotate(5deg);
    opacity: 0;
  }
  25% {
    transform: scale(0.5) rotate(4deg);
    opacity: 0;
  }
  50% {
    transform: scale(1) rotate(3deg);
    opacity: 0.5;
  }
  75% {
    transform: scale(1.1) rotate(2deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

.animate-scale-rotate {
  animation: scale-rotate 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
</style>



