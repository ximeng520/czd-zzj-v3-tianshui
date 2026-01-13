import { ref } from "vue";
export const faceIndexMenu = () => {
  const menu01List = ref([
    {
      type: "left",
      name: "住院充值",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/index/gh.png", import.meta.url).href,
      nextPage: "/hos/zycz/card",
    },
    {
      type: "left",
      name: "出院结算",
      des: "outpatientPayment",
      imgUrl: new URL("@/assets/hos/index/mz.png", import.meta.url).href,
      nextPage: "/hos/cyjs/index",
    },
    {
      type: "left",
      name: "满意度调查",
      des: "Report printing",
      imgUrl: new URL("@/assets/hos/index/bg.png", import.meta.url).href,
      nextPage: "/hos/bg/index",
    },
    {
      type: "right",
      name: "查住院明细",
      des: "Registration check-in",
      imgUrl: new URL("@/assets/hos/index/jzqd.png", import.meta.url).href,
      nextPage: "/hos/zyqd/card",
    },
    {
      type: "right",
      name: "票据重打印",
      des: "Document printing",
      imgUrl: new URL("@/assets/hos/index/yl.png", import.meta.url).href,
      nextPage: "/hos/yl/index",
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

  ) => {
    const menuList = menu01List.value;
    return menuList.filter((item) => item.type === type);
  };

  return {
    getMenuList,
  };
};
