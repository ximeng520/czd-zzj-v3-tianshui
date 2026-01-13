// 通用工具类 - 包含Decimal安全计算方法
import { Decimal } from 'decimal.js'

/**
 * 安全加法运算（解决浮点数精度问题）
 * @param a 第一个数
 * @param b 第二个数
 * @returns 两个数的和
 */
export const add = (a: number | string, b: number | string): number => {
  return new Decimal(a).add(new Decimal(b)).toNumber()
}

/**
 * 安全减法运算（解决浮点数精度问题）
 * @param a 被减数
 * @param b 减数
 * @returns 两个数的差
 */
export const subtract = (a: number | string, b: number | string): number => {
  return new Decimal(a).sub(new Decimal(b)).toNumber()
}

/**
 * 安全乘法运算（解决浮点数精度问题）
 * @param a 第一个数
 * @param b 第二个数
 * @returns 两个数的积
 */
export const multiply = (a: number | string, b: number | string): number => {
  return new Decimal(a).mul(new Decimal(b)).toNumber()
}

/**
 * 安全除法运算（解决浮点数精度问题）
 * @param a 被除数
 * @param b 除数
 * @returns 两个数的商
 * @throws 如果除数为0则抛出错误
 */
export const divide = (a: number | string, b: number | string): number => {
  if (new Decimal(b).isZero()) {
    throw new Error('除数不能为0')
  }
  return new Decimal(a).div(new Decimal(b)).toNumber()
}

/**
 * 四舍五入到指定小数位数
 * @param num 要四舍五入的数字
 * @param decimals 小数位数
 * @returns 四舍五入后的结果
 */
export const round = (num: number | string, decimals: number = 2): number => {
  return new Decimal(num).toDecimalPlaces(decimals, Decimal.ROUND_HALF_UP).toNumber()
}

/**
 * 格式化数字为千分位格式
 * @param num 要格式化的数字
 * @returns 千分位格式化后的字符串
 */
export const formatThousands = (num: number | string): string => {
  const decimal = new Decimal(num)
  const parts = decimal.toString().split('.')
  const integerPart = parts[0] || '0'
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  
  if (parts.length > 1) {
    return `${formattedInteger}.${parts[1]}`
  }
  
  return formattedInteger
}

/**
 * 格式化数字为指定小数位数和千分位格式
 * @param num 要格式化的数字
 * @param decimals 小数位数
 * @returns 格式化后的字符串
 */
export const formatNumber = (num: number | string, decimals: number = 2): string => {
  const roundedNum = new Decimal(num).toDecimalPlaces(decimals, Decimal.ROUND_HALF_UP)
  return formatThousands(roundedNum.toString())
}

/**
 * 检查值是否为数字
 * @param value 要检查的值
 * @returns 是否为数字
 */
export const isNumber = (value: any): boolean => {
  return Decimal.isDecimal(value) || !isNaN(parseFloat(value)) && isFinite(value)
}

/**
 * 获取两个数字之间的随机数
 * @param min 最小值
 * @param max 最大值
 * @returns 随机数
 */
export const randomBetween = (min: number, max: number): number => {
  const decimalMin = new Decimal(min)
  const decimalMax = new Decimal(max)
  const random = new Decimal(Math.random())
  return decimalMin.add(random.mul(decimalMax.sub(decimalMin))).toNumber()
}

/**
 * 获取两个数字之间的随机整数
 * @param min 最小值
 * @param max 最大值
 * @returns 随机整数
 */
export const randomIntBetween = (min: number, max: number): number => {
  const decimalMin = new Decimal(min)
  const decimalMax = new Decimal(max)
  const random = new Decimal(Math.random())
  const range = decimalMax.sub(decimalMin).add(1)
  return decimalMin.add(random.mul(range).floor()).toNumber()
}
