export interface ZyInfo {
    // "ID_NO": "62242719920617041X",
    //             "SF_NAME": "自费",
    //             "CHARGE_AMOUNT": "3.02",
    //             "INPATIENT_NO": "11807",
    //             "SEX": "男",
    //             "ADMISS_DATE": "2025-08-05 14:14:00",
    //             "BALANCE": "-3.02",
    //             "DEPO_AMOUNT": "0",
    //             "PATIENT_NAME": "孙科峰",
    //             "PATIENT_ID": "00001222",
    //             "PHONE_NUMBER": "11111111111",
    //             "ADMISS_TIMES": "1",
    //             "HOSPITAL_MARK": "10"
  /** 病人身份证号 */
  ID_NO: string;

  /** 病人费别 */
  SF_NAME: string;

  /** 总费用 */
  CHARGE_AMOUNT: string;

  /** 病人医院id */
  INPATIENT_NO: string;

  /** 病人性别 */
  SEX: string;

  /** 入院日期 */
  ADMISS_DATE: string;

    /** 账户余额 */
  BALANCE: string;

    /** 预交金 */
  DEPO_AMOUNT: string;

    /** 病人姓名 */
  PATIENT_NAME: string;

    /** 住院号 */
  PATIENT_ID: string;

    /** 住院次数 */
  ADMISS_TIMES: string;

    /** 联系电话 */
  PHONE_NUMBER: string;

  
  HOSPITAL_MARK: string;
  
}
