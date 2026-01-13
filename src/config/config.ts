// 环境配置变量定义
export const config = {
  // 应用基本信息
  title: import.meta.env.VITE_APP_TITLE,
  
  // API配置
  apiUrl: import.meta.env.VITE_APP_API_URL,

  baseUrl: "/proxy-api",

  // 本地服务API配置
  czdApiUrl: import.meta.env.VITE_APP_CZD_API_URL,

  // 本地服务API日志配置
  czdApiLogUrl: import.meta.env.VITE_APP_CZD_API_LOG_URL,

  // 本地服务API应用配置
  czdApiAppUrl: import.meta.env.VITE_APP_CZD_API_APP_URL,
  
  // 调试配置
  debug: import.meta.env.VITE_APP_DEBUG === 'true',
  
  // 日志配置
  logLevel: import.meta.env.VITE_APP_LOG_LEVEL,

  operatorNo: import.meta.env.VITE_TSET_OPERATOR_NO,

  bankName: import.meta.env.VITE_APP_BANK_NAME,
}

