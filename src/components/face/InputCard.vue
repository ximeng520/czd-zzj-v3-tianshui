<template>
  <div class="w-full">
    <div class="w-full flex items-center justify-center px-20 py-10">
      <input
        class="w-full h-24 text-4xl p-4 outline outline-4 text-yellow-600 outline-blue-400 rounded-2xl focus:outline-4 focus:outline-blue-400"
        id="cardInput"
        name="cardInput"
        type="text"
        v-model="inputValue"
        placeholder="请输入证件号"
        aria-label="请输入证件号"
      />
    </div>
    <div class="w-full px-20 py-10">
      <div
        v-for="(row, idx) in layoutButton"
        :key="idx"
        class="w-full flex gap-10 pb-10"
      >
        <el-button
          v-for="key in row"
          :key="key"
          type="primary"
          class="h-20 w-[calc(33%-28px)] text-4xl rounded-2xl shadow-2xl cursor-pointer shadow-blue-500/50 transition-transform hover:animate-[shake-btn_0.5s_ease-in]"
          :class="[
            {
              'key-action': ['backspace', 'cancel', 'confirm'].includes(key),
            },
          ]"
          @click="onKeyClick(key)"
        >
          <template v-if="key === 'backspace'"
            ><span class="i-tabler-backspace"></span
          ></template>
          <template v-else-if="key === 'confirm'">确认</template>
          <template v-else>{{ key }}</template>
        </el-button>
      </div>
    </div>
    <div class="w-full px-20 py-10">
      <TwoButton
        cancel-text="清空"
        confirm-text="确认"
        @confirm="onKeyClick('confirm')"
        @cancel="onKeyClick('cancel')"
      />
    </div>
  </div>
  <HomeAndBackButton />
</template>
<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useIDCardType } from "@/hooks";
import { HosMessage } from "@/utils";
import { TwoButton, HomeAndBackButton } from "@/components";

const { idType } = useIDCardType();
const inputValue = ref("");

const layoutButton = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["0", "X", "backspace"],
];

const props = defineProps({
  maxLength: {
    type: Number,
    default: 20,
  },
});

const emits = defineEmits(["readSuccess", "readFail"]);

const onKeyClick = (key: string) => {
  switch (key) {
    case "backspace": {
      inputValue.value = inputValue.value.slice(0, -1);
      break;
    }
    case "cancel": {
      inputValue.value = "";
      break;
    }
    case "clear": {
      inputValue.value = "";
      break;
    }
    case "confirm": {
      readCard();
      break;
    }
    default: {
      if (inputValue.value.length < props.maxLength) {
        inputValue.value += key;
      }
    }
  }
};

const readCard = async () => {
  if (!inputValue.value) {
    HosMessage.showWarning("请扫描您的健康卡号码");
    return;
  }
  try {
    const idCardType = idType(inputValue.value);
    console.log(idCardType);
    if (!idCardType) {
      HosMessage.showWarning("请输入正确的证件号");
      return;
    }
    emits("readSuccess", {
      hmlx: "1",
      hm: inputValue.value,
      idType: idCardType,
      medtrtCertType: "02",
      mdtrtCertNo: inputValue.value,
      brSfz: inputValue.value,
      cardSn: "",
      /**参保地医保区划 */
      insuplcAdmdvs: "",
    });
  } catch (error: any) {
    inputValue.value = "";
    emits("readFail", error.message || "读取证件号信息异常");
  }
};

onMounted(() => {
  // readCard();
});

defineOptions({
  name: "InputCard",
});
</script>

<style scoped>
.head-img {
  overflow: hidden;
  border-radius: 28px;
}
</style>
