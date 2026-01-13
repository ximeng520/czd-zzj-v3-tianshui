// API响应数据类型
export interface CzdApiRequest {
  funcName: string;
  funcPara?: any; 
  options?: Record<string, any>
}

export interface CzdApiResponse<T = any> {
  success: boolean;
  message: string; 
  data?: T
}