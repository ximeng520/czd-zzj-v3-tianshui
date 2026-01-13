import { request } from "@/utils";

/**
 * 获取打印结果
 * @param businessType '01': '建档','02': '挂号','03': '退号','04': '当日挂号','05': '当日退号','06': '预约挂号','07': '预约取号','08': '预约退号','09': '门诊充值','10': '门诊缴费','11': '门诊退费','12': '住院充值','13': '住院退费','14': '住院结算','15': '非医疗缴费','16': '非医疗撤销',
 * @returns 打印结果
 */
export function getPrintMsg(businessType: string) {
  return request.post("/print/getPrintMsg", { businessType });
}

/**
 * 更新打印次数 每次叠加1
 * @param receiptId 打印记录ID
 * @returns 打印结果
 */
export function updatePrintMsg(receiptId:number) {
  return request.post("/print/updatePrintMsg", { id:receiptId });
}