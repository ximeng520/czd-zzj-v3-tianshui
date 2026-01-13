import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { HosMessage } from "@/utils";
import { useLoadingStore, useTerminalStore } from "@/stores";
import router from "@/router";
import { config } from "@/config";
const service: AxiosInstance = axios.create({
  baseURL: config.baseUrl,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
});

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 初始化loadingStore
    const loadingStore = useLoadingStore();
    // 初始化terminalStore
    const terminalStore = useTerminalStore();
    // 显示加载状态
    loadingStore.showRequest();

    // 可以在这里添加token等认证信息
    const token = terminalStore.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: any) => {
    // 初始化loadingStore
    const loadingStore = useLoadingStore();
    // 初始化terminalStore
   // const terminalStore = useTerminalStore();
    // 请求错误时隐藏加载状态
    loadingStore.reset();
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<any>) => {
    // 初始化loadingStore
    const loadingStore = useLoadingStore();
    // 初始化terminalStore
    const terminalStore = useTerminalStore();
    // 隐藏加载状态
    loadingStore.reset();

    const data = response.data;
     console.error("Response :", response);
    if (data.code === 0) {
      return data;
    } else {
    
      let message = "请求失败";
      switch (data.code) {
        case 401:
          message = "未授权，请重新登录";
          // 可以在这里处理登录过期逻辑
          // 例如，清除token并跳转到登录页
          terminalStore.reset();
          router.push("/login");
          // 提示用户登录过期
          HosMessage.showError(message);
          break;
        case 403:
          message = "拒绝访问";
          break;
        case 404:
          message = "请求的资源不存在";
          break;
        case 500:
          message = "服务器错误";
          break;
        default:
          message = data.msg || "Error";
      }
      console.error("Response Error:",data.msg);
      // 可以在这里添加全局错误提示
      // ElMessage.error(data.message)
      return Promise.reject(new Error(message));
    }
  },
  (error: any) => {
    // 初始化loadingStore
    const loadingStore = useLoadingStore();
    // 初始化terminalStore
    const terminalStore = useTerminalStore();
    // 隐藏加载状态
    loadingStore.reset();
    console.error("Network Error:", error);
    let message = "请求失败";
    // 服务器返回错误状态码
    if (error.response) {
      const { status } = error.response;
      switch (status) {
        case 400:
          message = "请求错误";
          break;
        case 401:
          message = "未授权，请重新登录";
          // 可以在这里处理登录过期逻辑
          // 例如，清除token并跳转到登录页
          terminalStore.reset();
          router.push("/login");
          // 提示用户登录过期
          HosMessage.showError(message);
          break;
        case 403:
          message = "拒绝访问";
          break;
        case 404:
          message = "请求的资源不存在";
          break;
        case 500:
          message = "服务器错误";
          break;
        default:
          message = `请求失败，状态码: ${status}`;
      }
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      message = "网络异常，请检查网络连接";
    } else {
      // 请求配置出错
      message = error.message;
    }

    // 可以在这里添加全局错误提示
    // ElMessage.error(message)
    return Promise.reject(new Error(message));
  }
);

// 定义常用HTTP方法
const request = {
  // GET请求
  async get<T = any>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await service.get<T>(url, {
      params,
      ...config,
    });
    return response.data;
  },

  // POST请求
  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await service.post<T>(url, data, config);
    return response.data;
  },

  // PUT请求
  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await service.put<T>(url, data, config);
    return response.data;
  },

  // DELETE请求
  async delete<T = any>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await service.delete<T>(url, {
      params,
      ...config,
    });
    return response.data;
  },

  // PATCH请求
  async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await service.patch<T>(url, data, config);
    return response.data;
  },
};

export default request;
