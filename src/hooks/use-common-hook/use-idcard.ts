// 严格校验中国大陆身份证最后一位校验码
function isValidChineseID(id: string) {
  if (!/^\d{17}[\dX]$/.test(id)) return false;

  const coeff = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
  const checkCode = ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"];
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    sum += parseInt(id[i]!, 10) * coeff[i]!;
  }
  const mod = sum % 11;
  return checkCode[mod] === (id[17] || "").toUpperCase();
}

export function useIDCardType() {
  /**
   * 校验身份证类型
   * @param idNumber 身份证号
   * @returns 1 中国大陆居民身份证 2 外国人永久居留身份证
   */
  const idType = (idNumber: string) => {
    const id = (idNumber || "").trim().toUpperCase();
    // 1. 判断外国人永久居留身份证（18位，以910开头）
    if (/^9\d{16}[\dX]$/.test(id)) {
      return "2";
    }

    // 2. 判断中国大陆居民身份证
    if (
      /^\d{6}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dX]$/.test(
        id
      ) &&
      isValidChineseID(id)
    ) {
      return "0";
    }
    return "2";
  };

  /**
   * 校验身份证类型文本
   * @param idNumber 身份证号
   * @returns 中国大陆居民身份证 或 外国人永久居留身份证 或 未知证件类型
   */
  const idTypeText = (idNumber: string) => {
    switch (idType(idNumber)) {
      // case "1":
      //   return "中国大陆居民身份证";
      case "2":
        return "外国人永久居留身份证";
      default:
        return "未知证件类型";
    }
  };

  return {
    idType,
    idTypeText,
  };
}
