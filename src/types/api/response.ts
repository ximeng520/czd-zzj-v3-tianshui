// API响应数据类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// Fetch响应数据接口（与ApiResponse保持一致，用于兼容性）
export interface FetchResponseData<T = any> {
  code: number
  message: string
  data: T
}

// 分页请求参数
export interface PaginationParams {
  page: number
  pageSize: number
  [key: string]: any
}

// 分页响应数据
export interface PaginationResponse<T = any> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// API响应状态码
export const ResponseCode = {
  SUCCESS: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
} as const

export type ResponseCode = typeof ResponseCode[keyof typeof ResponseCode]
