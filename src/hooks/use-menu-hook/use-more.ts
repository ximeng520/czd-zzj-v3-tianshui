import { ref } from "vue";

export const useMoreMenu = () => {
  const menu01List = ref([
    {
      type: "more",
      name: "费用查询",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon1.png", import.meta.url)
        .href,
      nextPage: "/hos/fee/index",
    },
    {
      type: "more",
      name: "满意度",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon2.png", import.meta.url)
        .href,
      nextPage: "/hos/satisfaction/index",  
    },
    {
      type: "more",
      name: "个人建档",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon3.png", import.meta.url)
        .href,
      nextPage: "/hos/jkk/card",
    },
    {
      type: "more",
      name: "日清单查询",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon4.png", import.meta.url)  
        .href,
      nextPage: "/hos/fee/index",
    },
    {
      type: "more",
      name: "银行卡余额",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon5.png", import.meta.url)
        .href,
      nextPage: "/hos/bankye/index",
    },
    {
      type: "more",
      name: "医保备案信息",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon6.png", import.meta.url)
        .href,
      nextPage: "/hos/ybinfo/index",
    },
    {
      type: "more",
      name: "医保查余改密",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon7.png", import.meta.url)
        .href,
      nextPage: "/hos/ybupdate/index",
    },
    {
      type: "more",
      name: "价格公示",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon8.png", import.meta.url)
        .href,
      nextPage: "/hos/price/index",
    },
    {
      type: "more",
      name: "个人信息查询",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon9.png", import.meta.url)
        .href,
      nextPage: "/hos/person/index",
    },
    {
      type: "more",
      name: "修改信息",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon10.png", import.meta.url)
        .href,
      nextPage: "/hos/updateinfo/index",
    },
    {
      type: "more",
      name: "门诊发票",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon11.png", import.meta.url)
        .href,
      nextPage: "/hos/invoice/index",
    },
    {
      type: "more",
      name: "检查单打印",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon12.png", import.meta.url)
        .href,
      nextPage: "/hos/check/index",
    },{
      type: "more",
      name: "出院结算",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon13.png", import.meta.url)
        .href,
      nextPage: "/hos/settlement/index",  
    },
    {
      type: "more",
      name: "住院发票",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon14.png", import.meta.url)
        .href,
      nextPage: "/hos/invoice/index", 
    },
    {
      type: "more",
      name: "设备自检",
      des: "Registration service",
      imgUrl: new URL("@/assets/hos/firstmore/firstMore-icon15.png", import.meta.url)
        .href,
      nextPage: "/hos/selfcheck/index",
    },
  ]);

  // const menu02List = ref([
  //   {
  //     type: "lg",
  //     cardType: "1",
  //     name: "电子健康卡",
  //     des: "Electronic Health Card",
  //     imgUrl: new URL("@/assets/hos/card/dzjkk.png", import.meta.url).href,
  //   },
  //   {
  //     type: "lg",
  //     cardType: "2",
  //     name: "医保刷脸",
  //     des: "Medical Insurance Face",
  //     imgUrl: new URL("@/assets/hos/card/ybface.png", import.meta.url).href,
  //   },
  //   {
  //     type: "sm",
  //     cardType: "3",
  //     name: "身份证/永居证",
  //     des: "Identity Card/Permanent Resident Card",
  //     imgUrl: new URL("@/assets/hos/card/sfz.png", import.meta.url).href,
  //   },
  //   {
  //     type: "sm",
  //     cardType: "4",
  //     name: "电子医保",
  //     des: "Medical Insurance Card",
  //     imgUrl: new URL("@/assets/hos/card/dzyb.png", import.meta.url).href,
  //   },
  //   {
  //     type: "sm",
  //     cardType: "5",
  //     name: "手输证件号",
  //     des: "Manual Input ID Card Number",
  //     imgUrl: new URL("@/assets/hos/card/minput.png", import.meta.url).href,
  //   },
  //   {
  //     type: "sm",
  //     cardType: "6",
  //     name: "社保卡",
  //     des: "Social Security Card",
  //     imgUrl: new URL("@/assets/hos/card/ybcard.png", import.meta.url).href,
  //   },
  // ]);

  /**
   * 获取菜单列表
   * @param type 菜单类型
   * @param terminalType 终端类型
   * @returns 菜单列表
   */
  const getMoreMenuList = (
    type: "more",
    terminalType: "01" | "02"
  ) => {
    const menuList =
      terminalType === "01" ? menu01List.value : menu01List.value;
    return menuList.filter((item) => item.type === type);
  };

  return {
    getMoreMenuList,
  };
};
