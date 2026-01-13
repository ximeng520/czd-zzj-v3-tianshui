// 全局类型声明文件

// 导入所有类型
import type * as AllTypes from './index';

// 将所有类型声明为全局可用
declare global {
  // 从index.ts导出的所有类型都会自动成为全局类型
  // 这种方式允许index.ts中的类型自动成为全局类型
  // 新增类型文件只需在index.ts中添加export即可
  type ApiResponse<T = any> = AllTypes.ApiResponse<T>;
  type CzdApiRequest = AllTypes.CzdApiRequest;
  type CzdApiResponse<T = any> = AllTypes.CzdApiResponse<T>;
  type FetchResponseData<T = any> = AllTypes.FetchResponseData<T>;
  type PaginationParams = AllTypes.PaginationParams;
  type PaginationResponse<T = any> = AllTypes.PaginationResponse<T>;
  type ResponseCode = AllTypes.ResponseCode;
  type FetchConfig = AllTypes.FetchConfig;
  type TerminalInfo = AllTypes.TerminalInfo;
  type UserCardInfo = AllTypes.UserCardInfo;
  type ZyInfo=AllTypes.ZyInfo;
  type LoginParams = AllTypes.LoginParams;
  type Nullable<T> = AllTypes.Nullable<T>;
  type Optional<T> = AllTypes.Optional<T>;
  type Recordable<T = any> = AllTypes.Recordable<T>;
  type DeepPartial<T> = AllTypes.DeepPartial<T>;
  type PickKeys<T, K extends keyof T> = AllTypes.PickKeys<T, K>;
  type OmitKeys<T, K extends keyof T> = AllTypes.OmitKeys<T, K>;
  type ViteEnv = AllTypes.ViteEnv;
  type DateRange = AllTypes.DateRange;
  type TreeData<T = any> = AllTypes.TreeData<T>;
  type DeviceStatus = AllTypes.DeviceStatus;
  type Devices = AllTypes.Devices;
 
  type PayTypeEnum = AllTypes.PayTypeEnum;
  type PayOrders = AllTypes.PayOrders;
  type PayResult = AllTypes.PayResult;
  type PayRequest = AllTypes.PayRequest;
  
  // jQuery全局类型声明
  const jQuery: any;
  const $: any;
  
  interface Window {
    jQuery: any;
    $: any;
  }
}

// 确保文件被视为模块
export {};