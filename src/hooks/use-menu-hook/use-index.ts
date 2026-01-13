import { ref } from "vue";

export const useIndexMenu = () => {
  const menu01List = ref([
    {
      type: "left",
      name: "挂号业务",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/gh.png", import.meta.url).href,
      nextPage: "/hos/gh/menu",
      items: ["当日挂号", "急诊挂号", "便民挂号"],
    },
    {
      type: "left",
      name: "门诊缴费",
      des: "outpatientPayment",
      imgUrl: new URL("@/assets/hos/index/mz.png", import.meta.url).href,
      nextPage: "/hos/mzjf/index",
    },
    {
      type: "left",
      name: "化验单打印",
      des: "Report printing",
      imgUrl: new URL("@/assets/hos/index/bg.png", import.meta.url).href,
      nextPage: "/hos/bg/index",
    },
    {
      type: "right",
      name: "就诊签到",
      des: "Registration check-in",
      imgUrl: new URL("@/assets/hos/index/jzqd.png", import.meta.url).href,
      nextPage: "/hos/jzqd/index",
    },
    {
      type: "right",
      name: "医疗文书打印",
      des: "Document printing",
      imgUrl: new URL("@/assets/hos/index/yl.png", import.meta.url).href,
      nextPage: "/hos/yl/index",
    },
    {
      type: "right",
      name: "缴费凭证打印",
      des: "Print payment voucher",
      imgUrl: new URL("@/assets/hos/index/jf.png", import.meta.url).href,
      nextPage: "/hos/jf/index",
    },
    {
      type: "foot",
      name: "医院介绍",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/contMain-icon1.png", import.meta.url)
        .href,
      nextPage: "/hos/info/menu",
    },
    {
      type: "foot",
      name: "入院登记",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/contMain-icon2.png", import.meta.url)
        .href,
      nextPage: "/hos/zyinfo/index",
    },
    {
      type: "foot",
      name: "预交充值",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/contMain-icon3.png", import.meta.url)
        .href,
      nextPage: "/hos/cz/index",
    },
    {
      type: "foot",
      name: "智能导诊",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/contMain-icon4.png", import.meta.url)
        .href,
      nextPage: "/hos/dz/index",
    },
    {
      type: "foot",
      name: "更多",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/contMain-icon5.png", import.meta.url)
        .href,
      nextPage: "/hos/more/menu",
    },
  ]);

  const menu02List = ref([
    {
      type: "left",
      name: "挂号业务",
      nextPage: "/hos/gh/index",
    },
    {
      type: "left",
      name: "门诊缴费",
      nextPage: "/hos/mzjf/index",
    },
    {
      type: "left",
      name: "化验单打印",
      nextPage: "/hos/bg/index",
    },
    {
      type: "right",
      name: "就诊签到",
      nextPage: "/hos/jzqd/index",
    },
    {
      type: "right",
      name: "医疗文书打印",
      nextPage: "/hos/ws/index",
    },
    {
      type: "right",
      name: "其他打印",
      nextPage: "/hos/qtbg/index",
    },
  ]);

  /**
   * 获取菜单列表
   * @param type 菜单类型
   * @param terminalType 终端类型
   * @returns 菜单列表
   */
  const getMenuList = (
    type: "left" | "right" | "foot",
    terminalType: "01" | "02"
  ) => {
    const menuList =
      terminalType === "01" ? menu01List.value : menu02List.value;
    return menuList.filter((item) => item.type === type);
  };

  return {
    getMenuList,
  };
};
