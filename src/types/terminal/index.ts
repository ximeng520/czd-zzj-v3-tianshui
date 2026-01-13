/**
 * 终端信息
 */
export interface TerminalInfo {
  /** 终端ID */
  id: number; // Java 中是 Long，TS 中用 number（若 ID 超过 Number.MAX_SAFE_INTEGER 可用 string）

  /** 终端商户 */
  terminalMerchant?: string;

  /** 终端号 */
  terminalNo: string;

  /** 终端SN */
  terminalSn?: string;

  /** 终端IP地址 */
  terminalIp?: string;

  /** 终端授权码 */
  terminalAuthcode?: string;

  /** 终端门店号 */
  terminalStore?: string;

  /** 终端秘钥 */
  terminalKey?: string;

  /** 修改时间（最后刷新时间），单位：毫秒时间戳 */
  terminalLastReftime?: number;

  /** 操作员号 */
  operator: string;

  /** 状态（0: 正常, 1: 停用） */
  status?: string; // 或定义为 '0' | '1' 更严格

  /** 扩展字段1 */
  terminalOther1?: string;

  /** 扩展字段2 */
  terminalOther2?: string;

  /** 扩展字段3 */
  terminalOther3?: string;

  /** 扩展字段4 */
  terminalOther4?: string;

  /** 备注 */
  remark?: string;

  /** 银行名称 */
  bankName?: string;
}

// 登录请求参数
export interface LoginParams {
  /** 终端商户 */
  terminalMerchant?: string;

  /** 终端号 */
  terminalNo: string;

  /** 终端SN */
  terminalSn?: string;

  /** 终端IP地址 */
  terminalIp: string;

  /** 终端门店号 */
  terminalStore?: string;

  /** 终端类型 */
  terminalType: string;

  /** 终端MAC地址 */
  terminalMacList: string;

  /** 操作员号 */
  operator: string;

  /** 银行名称 */
  bankName?: string;
}
