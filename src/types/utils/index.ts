// 工具类型
export type Nullable<T> = T | null
export type Optional<T> = T | undefined
export type Recordable<T = any> = Record<string, T>
export type DeepPartial<T> = {
  [P in keyof T]?: DeepPartial<T[P]>
}
export type PickKeys<T, K extends keyof T> = Pick<T, K>
export type OmitKeys<T, K extends keyof T> = Omit<T, K>
