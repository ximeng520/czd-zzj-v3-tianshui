// 日期范围类型
export interface DateRange {
  start: string
  end: string
}

// 树形结构类型
export interface TreeData<T = any> {
  id: string | number
  label: string
  children?: TreeData<T>[]
  [key: string]: any
}

// 字典项类型
export interface DictItem {
  value: string | number
  label: string
  disabled?: boolean
  [key: string]: any
}
