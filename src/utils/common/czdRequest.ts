// czd-api.ts
import axios, { type AxiosRequestConfig } from "axios";
import { config } from "@/config";
import Base64Util from "./base64Util";
import jQuery from "jquery";
// 使用全局jQuery，避免局部导入
const $ = jQuery;

const instance = axios.create({
  baseURL: config.czdApiUrl,
  timeout: 75000,
});
// CZD服务封装通用请求
export async function callCZDFunction<T = any>(
  params: CzdApiRequest,
  isLog: boolean = false
): Promise<CzdApiResponse<T>> {
  try {
    const { funcName, funcPara, options } = params;
    let requestParams: any = { funcName, funcPara };
    if (funcPara) {
      requestParams.funcPara = Base64Util.encodeObject(funcPara);
    }
    console.log(options);
    if (options) {
      Object.keys(options).forEach((key) => {
        requestParams[key] = Base64Util.encodeObject(options[key]);
      });
    }
    const requestUrl = isLog ? config.czdApiLogUrl : "";
    const response = await instance.post(
      requestUrl,
      JSON.stringify(requestParams)
    );
    const { retCode, retMsg, retBody } = response.data;
    if (retCode === "00") {
      const data: T = retBody ? Base64Util.decodeJson(retBody) : "";
      return { success: true, message: retMsg || "请求成功", data };
    } else {
      return { success: false, message: retMsg || "请求失败" };
    }
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "网络请求失败",
    };
  }
}
// 其他服务调用
export async function callOrther<T = any>(
  url: any,
  params: any,
  config?: AxiosRequestConfig
): Promise<T> {
  try {
    const response = await instance({
      url,
      data: JSON.stringify(params),
      ...config,
    });
    if (response.status === 200) {
      console.log(response.data);
      return response.data;
    } else {
      return Promise.reject(response.statusText || "请求失败");
    }
  } catch (error: any) {
    return Promise.reject(error);
  }
}

export const callCZDAjax = function <T = any>(
  params: CzdApiRequest
): CzdApiResponse<T> {
  const { funcName, funcPara, options } = params;
  let requestParams: any = { funcName, funcPara };
  if (funcPara) {
    requestParams.funcPara = Base64Util.encodeObject(funcPara);
  }
  if (options) {
    Object.keys(options).forEach((key) => {
      requestParams[key] = Base64Util.encodeObject(options[key]);
    });
  }
  // 用于存储同步AJAX请求的结果
  let result: CzdApiResponse<T> = {
    success: false,
    message: "请求未完成",
  };

  try {
    // 使用已声明的$变量
    $.ajax({
      type: "post",
      processData: true,
      timeout: 75000,
      async: false, // 同步请求
      cache: false,
      url: config.czdApiUrl,
      data: JSON.stringify(requestParams),
      dataType: "json",
      success: function (rd: any): void {
        const { retCode, retMsg, retBody } = rd;
        if (retCode === "00") {
          const data: T = retBody
            ? Base64Util.decodeJson(retBody)
            : ("" as unknown as T);
          result = { success: true, message: retMsg || "请求成功", data };
        } else {
          result = { success: false, message: retMsg || "请求失败" };
        }
      },
      error: function (error: any): void {
        result = {
          success: false,
          message: error.message || "网络请求失败",
        };
      },
    });
  } catch (err: any) {
    result = {
      success: false,
      message: err.message || "程序异常",
    };
  }

  return result;
};
