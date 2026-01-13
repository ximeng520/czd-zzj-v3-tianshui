<template>
  <div id="base-hos">
    <IndexHead />
    <div class="content-no-footer">
      <el-progress :text-inside="true" :stroke-width="20" :percentage="progressPercentage" color="#9becff" />
      <div class="w-full flex justify-center">
        <div class="rounded-lg shadow-lg p-8 w-full">
          <h1 class="text-5xl font-bold text-center text-white mb-8">
            <span :class="{ 'animate-ellipsis': progressPercentage < 100 }">{{
              progressPercentage < 100 ? "设备检测中" : "设备检测完成" }}</span>
          </h1>
          <!-- 硬件设备列表 -->
          <div class="space-y-2">
            <!-- 银行卡读卡器 -->
            <div v-for="item in devices" class="device-item bg-gray-200/40 rounded-lg p-6 shadow-sm">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <div class="device-icon text-5xl text-blue-500 mr-4">
                    <el-icon class="w-8 h-8">
                      <component :is="item.icon" />
                    </el-icon>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-gray-800">
                      {{ item.deviceName }}
                    </h3>
                    <p :class="[
                      { 'animate-ellipsis': item.status === 'loading' },
                      'text-sm text-gray-500',
                    ]">
                      {{ item.message }}
                    </p>
                  </div>
                </div>
                <div class="flex items-center space-x-4">
                  <el-tag size="large" :type="item.status === 'normal' ? 'success' : 'danger'">
                    {{ getDeviceStatus(item.status) }}
                  </el-tag>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AlertMessage v-model:dialogVisible="dialogVisible" :message="message" />
      <div class="absolute bottom-10 left-0 w-full flex justify-center">
        <TwoButton cancel-text="重新检测" confirm-text="进入首页" @cancel="checkDevices" @confirm="login" />
      </div>
    </div>
    <ZzjFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, markRaw } from "vue";
import router from "@/router";
import { IndexHead, ZzjFooter, TwoButton, AlertMessage } from "@/components";
import { CreditCard, Printer, Key, User } from "@element-plus/icons-vue";
import {
  CzdIdCard,
  CzdPrint,
  CzdTools,
  TaskScheduler,
  HosMessage,
} from "@/utils";
import { config } from "@/config/config";
import { useTerminalStore } from "@/stores";
const terminalStore = useTerminalStore();
const dialogVisible = ref(false);
const message = ref("");
//计算进度条
const progressPercentage = computed(() => {
  const normalDevices = Object.values(devices.value).filter(
    (device) => device.status !== "loading"
  );
  return (normalDevices.length / Object.keys(devices.value).length) * 100;
});
// 响应式设备状态数据
const devices = ref<Devices>({
  bankCardReader: {
    status: "loading",
    deviceName: "银行卡读卡器",
    icon: markRaw(CreditCard),
    message: "正在检测",
  },
  thermalPrinter: {
    status: "loading",
    deviceName: "热敏打印机",
    icon: markRaw(Printer),
    message: "正在检测",
  },
  pinPad: {
    status: "loading",
    deviceName: "金属密码键盘",
    icon: markRaw(Key),
    message: "正在检测",
  },
  idCardReader: {
    status: "loading",
    deviceName: "身份证读卡器",
    icon: markRaw(User),
    message: "正在检测",
  },
});

const getDeviceStatus = (status: Devices[keyof Devices]["status"]) => {
  switch (status) {
    case "normal":
      return "正常";
    case "abnormal":
      return "异常";
    case "loading":
      return "检测中";
    default:
      return "检测中";
  }
};

// 检测设备的函数
const detectDevice = (deviceKey: keyof Devices) => {
  const device = devices.value[deviceKey];
  let result = { success: false, message: "" };
  switch (deviceKey) {
    case "bankCardReader":
      result = CzdTools.CheckCardReader();
      break;
    case "thermalPrinter":
      result = CzdPrint.CheckEpsonPrinter();
      break;
    case "pinPad":
      result = CzdTools.CheckESAM();
      break;
    case "idCardReader":
      result = CzdIdCard.CheckIdCardReader();
      break;
    default:
      break;
  }
  console.log(device.deviceName, result);
  devices.value[deviceKey].status = result.success ? "normal" : "abnormal";
  devices.value[deviceKey].message = result.success
    ? "检测通过"
    : result.message || "检测失败";
  // 显示检测结果消息
  HosMessage.showMessage(
    `${device.deviceName}${device.message}`,
    result.success ? "success" : "error"
  );
};

function checkDevices() {
  Object.keys(devices.value).forEach((key) => {
    devices.value[key as keyof Devices].status = "loading";
    devices.value[key as keyof Devices].message = "正在检测";
  });
  Promise.resolve().then(() => {
    const taskScheduler = new TaskScheduler({
      parallelCount: 1,
    });
    Object.keys(devices.value).forEach((key) => {
      taskScheduler.add(async () => detectDevice(key as keyof Devices), {
        delay: 1000,
      });
    });
    taskScheduler.add(async () => login(), {
      delay: 1000,
    });
  });
}

function login() {
  let bankName = config.bankName;
  const localInfo = CzdTools.GetMac();
  const operatorNo = CzdTools.GetOperatorNo().operatorNo;
  const terminalNo = CzdTools.GetHardwareSerialNo().terminalNo;
  const terminalType = CzdTools.GetTmlType().terminalType;
  const landiConfig = CzdTools.GetLandiConfig().config;
  if (landiConfig && landiConfig.split("|").length > 0) {
    bankName = landiConfig.split("|")[0];
  }
  terminalStore
    .login({
      operator: operatorNo || config.operatorNo,
      terminalNo,
      terminalType: terminalType || "21",
      terminalIp: localInfo.terminalIpList,
      terminalMacList: localInfo.terminalMacList,
      bankName: bankName,
    })
    .then(() => {
      router.push("/hos/index");
    })
    .catch((err) => {
      console.log(err);
      dialogVisible.value = true;
      message.value = "登录失败" + err.message;
    });
}

onMounted(() => {
  checkDevices();
});
</script>

<style scoped>
/* 自定义样式将在这里添加 */
</style>
