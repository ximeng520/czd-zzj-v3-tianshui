import { ref } from "vue";

export const useCardMenu = () => {
  const menu01List = ref([
    {
      type: "lg",
      cardType: "1",
      name: "电子健康卡",
      des: "Electronic Health Card",
      imgUrl: new URL("@/assets/hos/card/dzjkk.png", import.meta.url).href,
    },
    {
      type: "lg",
      cardType: "2",
      name: "医保刷脸",
      des: "Medical Insurance Face",
      imgUrl: new URL("@/assets/hos/card/ybface.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "3",
      name: "身份证/永居证",
      des: "Identity Card/Permanent Resident Card",
      imgUrl: new URL("@/assets/hos/card/sfz.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "4",
      name: "电子医保",
      des: "Medical Insurance Card",
      imgUrl: new URL("@/assets/hos/card/dzyb.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "5",
      name: "手输证件号",
      des: "Manual Input ID Card Number",
      imgUrl: new URL("@/assets/hos/card/minput.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "6",
      name: "社保卡",
      des: "Social Security Card",
      imgUrl: new URL("@/assets/hos/card/ybcard.png", import.meta.url).href,
    },
  ]);

  const menu02List = ref([
    {
      type: "lg",
      cardType: "1",
      name: "电子健康卡",
      des: "Electronic Health Card",
      imgUrl: new URL("@/assets/hos/card/dzjkk.png", import.meta.url).href,
    },
    {
      type: "lg",
      cardType: "2",
      name: "医保刷脸",
      des: "Medical Insurance Face",
      imgUrl: new URL("@/assets/hos/card/ybface.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "3",
      name: "身份证/永居证",
      des: "Identity Card/Permanent Resident Card",
      imgUrl: new URL("@/assets/hos/card/sfz.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "4",
      name: "电子医保",
      des: "Medical Insurance Card",
      imgUrl: new URL("@/assets/hos/card/dzyb.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "5",
      name: "手输证件号",
      des: "Manual Input ID Card Number",
      imgUrl: new URL("@/assets/hos/card/minput.png", import.meta.url).href,
    },
    {
      type: "sm",
      cardType: "6",
      name: "社保卡",
      des: "Social Security Card",
      imgUrl: new URL("@/assets/hos/card/ybcard.png", import.meta.url).href,
    },
  ]);

  /**
   * 获取菜单列表
   * @param type 菜单类型
   * @param terminalType 终端类型
   * @returns 菜单列表
   */
  const getCardMenuList = (
    type: "lg" | "sm",
    terminalType: "01" | "02"
  ) => {
    const menuList =
      terminalType === "01" ? menu01List.value : menu02List.value;
    return menuList.filter((item) => item.type === type);
  };

  return {
    getCardMenuList,
  };
};
