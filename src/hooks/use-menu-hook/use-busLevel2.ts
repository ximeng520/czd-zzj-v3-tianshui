import { onMounted, ref } from "vue";
/**
 * 业务二级菜单类型列表
 */
const busLevel2TypeList = ["gh", "mz", "hos", "dept", "doc", "pay"];

/**
 * 业务二级菜单图标映射表
 */
const busLevel2IconMap = new Map([
  ["drgh", new URL("@/assets/hos/level2menu/drgh.png", import.meta.url).href],
  ["jzgh", new URL("@/assets/hos/level2menu/jzgh.png", import.meta.url).href],
  ["bmgh", new URL("@/assets/hos/level2menu/bmgh.png", import.meta.url).href],
  ["yyjs", new URL("@/assets/hos/level2menu/yyjs.png", import.meta.url).href],
  ["ksjs", new URL("@/assets/hos/level2menu/ksjs.png", import.meta.url).href],
  ["ysjs", new URL("@/assets/hos/level2menu/d.png", import.meta.url).href],
  ["scanPay", new URL("@/assets/hos/pay/wx.png", import.meta.url).href],
  ["bankPay", new URL("@/assets/hos/pay/ysf.png", import.meta.url).href],
]);

/**
 * 业务二级菜单名称映射表
 */
const busLevel2NameMap = new Map([
  [
    "drgh",
    {
      name: "预约挂号",
      des: "Appointment registration",
      class: "bg-[#42a2ff]",
    },
  ],
  [
    "jzgh",
    { name: "急诊挂号", des: "Emergency registration", class: "bg-[#ff9900]" },
  ],
  [
    "bmgh",
    { name: "便民挂号", des: "Convenient registration", class: "bg-[#00cbb5]" },
  ],
  [
    "yyjs",
    { name: "医院介绍", des: "Hospital introduction", class: "bg-[#42a2ff]" },
  ],
  [
    "ksjs",
    { name: "科室介绍", des: "Department introduction", class: "bg-[#ff9900]" },
  ],
  [
    "ysjs",
    { name: "专家介绍", des: "Expert introduction", class: "bg-[#00cbb5]" },
  ],
  [
    "scanPay",
    { name: "微信支付", des: "WeChat payment", class: "bg-[#00cbb5]" },
  ],
  ["bankPay", { name: "银行支付", des: "Bank payment", class: "bg-[#00cbb5]" }],
]);

/**
 * 业务二级菜单跳转页面映射表
 */
const busLevel2NextPageMap = new Map([
  ["drgh", "/hos/gh/card"],
  ["jzgh", "/hos/gh/card"],
  ["bmgh", "/hos/gh/card"],
  ["yyjs", "/hos/info"],
  ["ksjs", "/hos/info"],
  ["ysjs", "/hos/info"],
  ["scanPay", "/hos/gh/scanPay"],
  ["bankPay", "/hos/gh/bankPay"],
]);

/**
 * 业务二级菜单类型01映射表
 */
const type01Level2Map = new Map([
  ["gh", ["drgh", "jzgh", "bmgh"]],
  ["hos", ["yyjs", "ksjs", "ysjs"]],
  ["pay", ["scanPay", "bankPay"]],
]);

/**
 * 业务二级菜单类型02映射表
 */
const type02Level2Map = new Map([["gh", ["drgh", "jzgh", "bmgh"]]]);

export const useBusLevel2Menu = () => {
  const type01Level2List = ref<
    {
      type: (typeof busLevel2TypeList)[number];
      name: string;
      des: string;
      class: string;
      icon: string;
      nextPage: string;
    }[]
  >([]);
  const type02Level2List = ref<
    {
      type: (typeof busLevel2TypeList)[number];
      name: string;
      des: string;
      class: string;
      icon: string;
      nextPage: string;
    }[]
  >([]);

  const buildLevel2Menu = () => {
    type01Level2List.value = [];
    type02Level2List.value = [];
    busLevel2TypeList.forEach((type) => {
      const type01List = type01Level2Map.get(type);
      const type02List = type02Level2Map.get(type);
      if (type01List) {
        type01List.forEach((busType) => {
          const itemName = busLevel2NameMap.get(busType);
          type01Level2List.value.push({
            type,
            name: itemName?.name || "",
            des: itemName?.des || "",
            class: itemName?.class || "",
            icon: busLevel2IconMap.get(busType) || "",
            nextPage: busLevel2NextPageMap.get(busType) || "",
          });
        });
      }
      if (type02List) {
        type02List.forEach((busType) => {
          const itemName = busLevel2NameMap.get(busType);
          type02Level2List.value.push({
            type,
            name: itemName?.name || "",
            des: itemName?.des || "",
            class: itemName?.class || "",
            icon: busLevel2IconMap.get(busType) || "",
            nextPage: busLevel2NextPageMap.get(busType) || "",
          });
        });
      }
    });
  };

  onMounted(() => {
    buildLevel2Menu();
  });

  /**
   * 获取业务二级菜单列表
   * @param type 菜单类型
   * @param terminalType 终端类型
   * @returns 业务二级菜单列表
   */
  const getBusLevel2MenuList = (
    type: (typeof busLevel2TypeList)[number],
    terminalType: "01" | "02"
  ) => {
    const menuList =
      terminalType === "01" ? type01Level2List.value : type02Level2List.value;
    return menuList.filter((item) => item.type === type);
  };

  return {
    getBusLevel2MenuList,
  };
};
