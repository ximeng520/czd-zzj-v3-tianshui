export interface UserCardInfo {
  /** 病人电子健康卡号 */
  brCard: string;

  /** 病人身份证号 */
  brSfz: string;

  /** 病人姓名 */
  bfXm: string;

  /** 病人手机号 */
  brPhone: string;

  /** 病人医院id */
  brYyid: string;

  /** 病人医院号码 */
  brYyhm: string;

  /** 帐号状态（0正常 1停用） */
  status?: string;

  sex: string;
  age: string;
  nation?: string;
  birthDay?: string;
  address?: string; // 默认值为 ""，所以可选且默认为空字符串
  balance?: number; //
  hm: string;
  /** 号码类型 1、证件号 2、卡号 3、PATID 4、门诊病历号 */
  hmlx: string;
  mzlx?: string;
  operCode?: string;
  lxrxm?: string;
  lxrdh?: string;
  lxrzjh?: string;
  lxrgx?: string;
  zydm?: string;
  mzdm?: string;
  ybrc?: string;
  mzlb?: string;
  yqdm?: string;
  idType?: string;
  /** 就诊凭证类型 01：电子凭证令牌 02：身份证号 03：社会保障卡卡号 */
  mdtrtCertType?: string;
  /** 就诊凭证类型为“01”时填写电子凭证令牌，为“02”时填写身份证号，为“03”时填写社会保障卡卡号 */
  mdtrtCertNo?: string;
  /** 就诊凭证类型为“03社会保障卡卡号”时必填 */
  cardSn?: string;
  /**参保地医保区划 */
  insuplcAdmdvs?: string;
  readCardTime?: number;
  infoStatus: string;
  infoStatusName: string;
}
