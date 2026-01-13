// 假设 PayTypeEnum 是一个枚举，用字符串字面量表示
export type PayTypeEnum =
  | "OFFLINE_QRCODE"
  | "OFFLINE_REFUND"
  | "OFFLINE_QUERY"
  | "OFFLINE_PAYCODE"
  | "OFFLINE_REFUND_QUERY"
  | "ONLLINE_QRCODE"
  | "ONLLINE_QUERY"
  | "ONLLINE_REFUND"
  | "ONLLINE_REFUND_QUERY"
  | "BANKCARD_SIGN"
  | "BANKCARD_PAY"
  | "BANKCARD_REFUND"
  | "BANKCARD_BALANCE"
  | "CASH_PAY";

/**
 * 交易类型
 */
export type TransactionType =
  | "01" // 消费交易
  | "02"; // 退款交易

/**
 * 支付方式
 */
export type TradingChannel =
  | "01" // 现金支付
  | "02" // 云闪付
  | "03" // 微信
  | "04" // 支付宝
  | "05" // 聚合付
  | "06"; // 银行卡

/**
 * 业务类型
 */
export type BusinessType =
  | "02" // 挂号
  | "03" // 退号
  | "09" // 门诊充值
  | "10" // 门诊缴费
  | "12"; // 住院充值
/**
 * 交易流水实体 - PayOrders
 */
export interface PayOrders {
  /**
   * 商户号
   */
  merchantCode?: string;

  /**
   * 终端号
   */
  terminalNo?: string;

  /**
   * 操作员
   */
  operatorNo?: string;

  /**
   * 终端流水（预记录流水号）
   */
  terminalTraceno?: string;

  /**
   * 终端流水（正反交易关联流水号）
   */
  terminalOldTraceno?: string;

  /**
   * 交易类型
   */
  transactionType?: TransactionType;

  /**
   * 支付方式
   */
  tradingChannel?: TradingChannel;

  /**
   * 支付时间
   */
  transTime?: string; // LocalDateTime -> ISO string

  /**
   * 支付金额（字符串形式，避免精度问题）
   */
  transAmount?: string; // BigDecimal -> string

  /**
   * 业务类型
   */
  businessType?: BusinessType;

  /**
   * 患者姓名
   */
  patientName?: string;

  /**
   * 患者性别
   */
  patientSex?: string;

  /**
   * 患者卡号
   */
  patientCardno?: string;

  /**
   * 患者ID
   */
  patientId?: string;

  /**
   * 身份证号
   */
  patientCertno?: string;

  /**
   * 患者电话
   */
  patientPhone?: string;

  /**
   * 扩展字段（用于患者信息扩展字段）
   */
  patientExtend?: string;

  /**
   * 支付卡号
   */
  bankCard?: string;

  /**
   * 支付凭据
   */
  referenceNo?: string;

  /**
   * 支付订单
   */
  bankOrderNo?: string;

  /**
   * 中间凭据(正反交易关联单号)
   */
  serialNo?: string;

  /**
   * 扩展字段（支付字段扩展）
   */
  payExtend?: string;

  /**
   * 状态
   */
  status?: string;

  /**
   * 备注
   */
  remark?: string;

  /**
   * 终端类型
   */
  terminalType?: string;
}

export interface PayRequest {
  orderDetails?: PayOrders;

   /**
   * 交易类型 
   */
  payType: PayTypeEnum;

  /**
   * 付款码 / 或者支付链接
   */
  qrCode?: string;

  /**
   * 异步通知地址
   */
  notifyUrl?: string;

  /**
   * 支付超时时间（单位：秒，或其他约定格式）
   */
  payTimeOut?: string;

  /**
   * 商户号
   */
  merchantCode?: string;

  /**
   * 终端号
   */
  terminalNo?: string;

  /**
   * 支付金额（字符串形式，避免精度问题）
   */
  transAmount?: string;

  /**
   * 支付卡号
   */
  bankCard?: string;

  /**
   * 付款机构编码（如微信、支付宝、银联等的银行/渠道编码）
   */
  bankType?: string;

  /**
   * 支付凭据（如微信 prepay_id、支付宝 trade_no 等）
   */
  referenceNo?: string;

  /**
   * 银行侧支付订单号
   */
  bankOrderNo?: string;

  /**
   * 中间凭据（正反交易关联单号，用于撤销/退款关联）
   */
  serialNo?: string;

  /**
   * 是否自动退款（"Y"/"N" 或 "true"/"false"，根据后端约定）
   */
  autoRefund?: string;

  /**
   * 业务类型
   */
  transTime?: string;
}

export interface PayResult {
  /**
   * 付款码 / 或者支付链接
   */
  qrCode?: string;
  notifyUrl?: string;
  payTimeOut?: string;

  /**
   * 商户号
   */
  merchantCode?: string;

  /**
   * 终端号
   */
  terminalNo?: string;

  /**
   * 支付金额
   */
  transAmount?: string;

  /**
   * 支付卡号
   */
  bankCard?: string;

  /**
   * 付款机构编码
   */
  bankType?: string;

  /**
   * 支付凭据
   */
  referenceNo?: string;

  /**
   * 支付订单
   */
  bankOrderNo?: string;

  /**
   * 中间凭据(正反交易关联单号)
   */
  serialNo?: string;

  /**
   * 交易类型（字符串形式）
   */
  transactionType?: string;

  /**
   * 支付方式
   */
  tradingChannel?: string;

  /**
   * 支付时间
   */
  transTime?: string;

  payStatus?: string;
  payStatusName?: string;

  accessType?: string;
  cardKind?: string;
  wxDataPackage?: string;
  outTradeNo?: string;
  prepayId?: string;
  orderId?: string;
}
