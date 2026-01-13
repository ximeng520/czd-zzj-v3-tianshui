import { callOrther } from "@/utils/common/czdRequest";

type IcbcPayConfig = {
  payUrl: string;
  apiToken: string;
  merchantCode: string;
};

export class IcbcPay {
  private static PayConfig: IcbcPayConfig = {
    payUrl: "http://8.130.145.107:9999/api/v1/icbc/",
    apiToken: "GLYBZHLWZ37KSRGNM34AO1FAF9BSNHKO",
    merchantCode: "270451010010",
  };

  // 构造函数（可选，用于自定义配置）
  constructor(customConfig = {}) {
    // 合并默认配置和自定义配置
    IcbcPay.PayConfig = Object.assign({}, IcbcPay.PayConfig, customConfig);
  }

  private static getPayUrl(payType: PayTypeEnum) {
    switch (payType) {
      case "OFFLINE_QRCODE":
        return IcbcPay.PayConfig.payUrl + "qrcode";
      case "OFFLINE_REFUND":
        return IcbcPay.PayConfig.payUrl + "refund";
      case "OFFLINE_QUERY":
        return IcbcPay.PayConfig.payUrl + "query";
      case "OFFLINE_PAYCODE":
        return IcbcPay.PayConfig.payUrl + "payCode";
      case "OFFLINE_REFUND_QUERY":  
        return IcbcPay.PayConfig.payUrl + "refundQuery";
      case "ONLLINE_QRCODE":
        return IcbcPay.PayConfig.payUrl + "onlinePay";
      case "ONLLINE_QUERY":
        return IcbcPay.PayConfig.payUrl + "onlinePayQuery";
      case "ONLLINE_REFUND":
        return IcbcPay.PayConfig.payUrl + "onlineRefund";
      case "ONLLINE_REFUND_QUERY":
        return IcbcPay.PayConfig.payUrl + "onlineRefundQuery";
    }
    return Promise.reject(
      new Error("工行支付暂不支持[" + payType + "]该支付方式")
    );
  }

  static async pay(params: PayRequest) {
    const config = Object.assign({}, IcbcPay.PayConfig, params);
    const { payType = '' } = config;
    if (payType.startsWith("OFFLINE") || payType.startsWith("ONLINE")) {
      const {
        code,
        message = "交易失败",
        data,
      } = await IcbcPay.ScanCode(config);
      if (payType === "OFFLINE_QUERY") {
        if (code === 200 && data.payStatus === "00") {
          return data;
        }
        return Promise.reject(new Error(data.payStatusName || message));
      }
      if (code === 200) {
        return data;
      }
      return Promise.reject(new Error(message));
    }
    return Promise.reject(
      new Error("工行支付暂不支持[" + payType + "]该支付方式")
    );
  }

  private static async ScanCode(params: PayRequest) {
    return await callOrther(IcbcPay.getPayUrl(params.payType), params, {
      method: "POST",
      headers: {
        "api_token": IcbcPay.PayConfig.apiToken,
        "Content-Type": "application/json",
      },
    });
  }
}
