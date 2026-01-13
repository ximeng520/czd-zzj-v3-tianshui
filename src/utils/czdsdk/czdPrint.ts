import { callCZDAjax, callCZDFunction } from "@/utils/common/czdRequest";

export class CzdPrint {
  /**
   * 检查爱普生打印机是否连接
   * @returns
   */
  static CheckEpsonPrinter = function () {
    return callCZDAjax({
      funcName: "CheckEpsonPrinter",
    });
  };

  /**
   * 打开爱普生打印机
   * @returns
   */
  static OpenEpsonPrinter = function () {
    return callCZDAjax({
      funcName: "OpenEpsonPrinter",
    });
  };

  /**
   * 关闭爱普生打印机
   * @param line 切纸行数（仅允许 0-255）
   * @returns
   */
  static CloseEpsonPrinter = async function (line: number = 1) {
    return await callCZDFunction({
      funcName: "CloseEpsonPrinter",
      funcPara: line.toString(),
    });
  };

  /**
   * 切纸
   * @param line 切纸行数（仅允许 0-255）
   * @returns
   */
  static EpsonCutPaper = async function (line: number = 1) {
    return await callCZDFunction({
      funcName: "EpsonCutPaper",
      funcPara: line.toString(),
    });
  };

  /**
   * 切纸
   * @param line 切纸行数（仅允许 0-255）
   * @returns
   */
  static EpsonCutPaperEx = async function (line: number = 1) {
    return await callCZDFunction({
      funcName: "EpsonCutPaperEx",
      funcPara: line.toString(),
    });
  };

  //空行 进纸行数
  static EpsonFeedLines = async function (line: number = 1) {
    return await callCZDFunction({
      funcName: "EpsonFeedLines",
      funcPara: line.toString(),
    });
  };

  /**
   *
   * @param shortmode 对齐模式编号（仅允许 0-2）:
   *   0 - 左对齐
   *   1 - 居中对齐
   *   2 - 右对齐
   * @returns
   */
  static SetEpsonSetAlignment = async function (shortmode: 0 | 1 | 2) {
    return await callCZDFunction({
      funcName: "EpsonSetAlignment",
      funcPara: shortmode.toString(),
    });
  };

  /**
   * 设置爱普生打印机左对齐 margin
   * @param left 左 margin （仅允许 0-255）
   * @param top 上 margin （仅允许 0-255）
   * @returns
   */
  static SetEpsonPrinterLeftMargin = async function (
    left: number = 0,
    top: number = 0
  ) {
    return await callCZDFunction({
      funcName: "SetEpsonPrinterLeftMargin",
      funcPara: left.toString() + "|" + top.toString(),
    });
  };

  /**
   * 设置爱普生打印机字体模式
   * @param shortmode 模式编号（仅允许 0-6）:
   *   0 - 正常字体
   *   1 - 加粗
   *   2 - 倍高
   *   3 - 倍宽
   *   4 - 下划线
   *   5 - 倍宽高
   *   6 - 倍宽高（同5，保留兼容）
   */
  static SetEpsonPrinterMode = async function (
    shortmode: 0 | 1 | 2 | 3 | 4 | 5 | 6
  ) {
    return await callCZDFunction({
      funcName: "SetEpsonPrinterMode",
      funcPara: shortmode.toString(),
    });
  };

  /**
   * 清除凭条打印机缓存
   * @returns
   */
  static PrintClean = function () {
    return callCZDAjax({
      funcName: "PrintClean",
    });
  };

  /**
   * 打印凭条
   * @param text 凭条内容
   * @returns
   */
  static PrintReceipt = async function (text: string) {
    return await callCZDFunction({
      funcName: "PrintReceipt",
      funcPara: text,
    });
  };

  /**
   * 创建二维码
   * @param text 二维码内容
   * @param x 二维码x坐标
   * @param y 二维码y坐标
   * @param size 二维码大小（建议 0-20）
   * @param path 二维码保存路径（默认：C:\\landi\\ditempOrderQR.bmp）
   * @returns
   */
  static CreateQRCode = async function (
    text: string,
    x: number = 0,
    y: number = 0,
    size: number = 8,
    path: string = "C:\\landi\\ditempOrderQR.bmp"
  ) {
    const result = await callCZDFunction({
      funcName: "CreateQRCode",
      funcPara: path + "|" + text + "|" + x + "|" + y + "|" + size,
    });
    return { path, ...result };
  };

  /**
   * 创建条形码
   * @param strCode 条形码内容
   * @param iBarCodeMode 条形码模式（仅允许 0-1）:
   *   0 - 不添加字符串
   *   1 - 添加字符串
   * @param iBarCodeHeight 条形码高度（仅允许 0-255）
   * @param iBCStartX 条形码x坐标（仅允许 0-255）
   * @param iBCStartY 条形码y坐标（仅允许 0-255）
   * @param iCodeStartX 字符串x坐标（仅允许 0-255）
   * @param iCodeStartY 字符串y坐标（仅允许 0-255）
   * @param iSpace 字符间距（仅允许 0-255）
   * @param strFontType 字体类型（默认：宋体）
   * @param iFontSize 字体大小（仅允许 0-255）
   * @param path 条形码保存路径（默认：C:\\landi\\ditempOrderBar.bmp）
   * @returns
   */
  static CreateBarCode = async function (
    strCode: string,
    iBarCodeMode: number = 0,
    iBarCodeHeight: number = 50,
    iBCStartX: number = 0,
    iBCStartY: number = 0,
    iCodeStartX: number = 0,
    iCodeStartY: number = 0,
    iSpace: number = 2,
    strFontType: string = "宋体",
    iFontSize: number = 3,
    path: string = "C:\\landi\\ditempOrderBar.bmp"
  ) {
    const result = await callCZDFunction({
      funcName: "CreateBarCode",
      funcPara:
        path +
        "|" +
        strCode +
        "|" +
        iBarCodeMode +
        "|" +
        iBarCodeHeight +
        "|" +
        iBCStartX +
        "|" +
        iBCStartY +
        "|" +
        iCodeStartX +
        "|" +
        iCodeStartY +
        "|" +
        iSpace +
        "|" +
        strFontType +
        "|" +
        iFontSize,
    });
    return { path, ...result };
  };

  /**
   * 打印图片
   * @param path 图片路径（默认：C:\\landi\\ditempOrderQR.bmp）
   * @returns
   */
  static PrintImageFromFile = async function (
    path: string = "C:\\landi\\ditempOrderQR.bmp"
  ) {
    return callCZDFunction({
      funcName: "PrintImageFromFile",
      funcPara: path,
    });
  };

  /**
   * 打印条形码
   * @param text 条形码内容
   * @param marginLeft 左 margin （仅允许 0-255）
   * @deprecated 请使用 {@link CreateBarCode,PrintImageFromFile} 替代
   * @returns
   */
  static PrintBarCode = async function (text: string, marginLeft: number = 0) {
    const response = await CzdPrint.SetEpsonPrinterLeftMargin(marginLeft);
    if (!response.success) {
      return response;
    }
    return await callCZDFunction({
      funcName: "PrintBarCode",
      funcPara: text.length + "|" + text,
    });
  };

  static PrintArry = async function (array: any[]) {
    let response = await CzdPrint.OpenEpsonPrinter();
    if (!response.success) {
      return Promise.reject(response.message || "打印机打开失败");
    }
    for (let item of array) {
      if (item.qrcode == "true") {
        const {
          content,
          marginLeft = 80,
          x = 8,
          y = 8,
          size = 5,
          alginCenter = "false",
        } = item;
        const responseCreate = await CzdPrint.CreateQRCode(content, x, y, size);
        if (!responseCreate.success) {
          return responseCreate;
        }
        const { path } = responseCreate;
        if (alginCenter == "true") {
          await CzdPrint.SetEpsonSetAlignment(1);
          response = await CzdPrint.PrintImageFromFile(path as string);
          response = await CzdPrint.SetEpsonSetAlignment(0);
        } else {
          await CzdPrint.SetEpsonPrinterLeftMargin(marginLeft);
          response = await CzdPrint.PrintImageFromFile(path as string);
          response = await CzdPrint.SetEpsonPrinterLeftMargin(0);
        }
      } else if (item.brcode == "true") {
        const { content, marginLeft = 80, alginCenter = "false" } = item;
        const responseCreate = await CzdPrint.CreateBarCode(content);
        if (!responseCreate.success) {
          return responseCreate;
        }
        const { path } = responseCreate;
        if (alginCenter == "true") {
          response = await CzdPrint.SetEpsonSetAlignment(1);
          response = await CzdPrint.PrintImageFromFile(path as string);
          response = await CzdPrint.SetEpsonSetAlignment(0);
        } else {
          response = await CzdPrint.SetEpsonPrinterLeftMargin(marginLeft);
          response = await CzdPrint.PrintImageFromFile(path as string);
          response = await CzdPrint.SetEpsonPrinterLeftMargin(0);
        }
      } else if (item.printFile == "true") {
        const { content, marginLeft = 80, alginCenter = "false" } = item;
        if (alginCenter == "true") {
          response = await CzdPrint.SetEpsonSetAlignment(1);
          response = await CzdPrint.PrintImageFromFile(content);
          if (!response.success) {
            return response;
          }
          response = await CzdPrint.SetEpsonSetAlignment(0);
        } else {
          response = await CzdPrint.SetEpsonPrinterLeftMargin(marginLeft);
          response = await CzdPrint.PrintImageFromFile(content);
          if (!response.success) {
            return response;
          }
          response = await CzdPrint.SetEpsonPrinterLeftMargin(0);
        }
      } else if (item.blank == "true") {
        // 获取空行数
        response = await CzdPrint.EpsonFeedLines(item.line || 0);
      } else if (item.content != null && item.content != "") {
        const {
          content,
          marginLeft,
          align = "left",
          bold = "false",
          italic = "false",
          doubleH = "false",
          doubleW = "false",
          doubleHW = "false",
          alginCenter = "false",
        } = item;
        //左边距
        if (marginLeft) {
          response = await CzdPrint.SetEpsonPrinterLeftMargin(marginLeft);
        }
        //是否加粗
        if (bold == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(1);
        }
        //是否斜体
        if (italic == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(4);
        }
        //是否倍高
        if (doubleH == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(2);
        }
        //是否倍宽
        if (doubleW == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(3);
        }
        //是否倍宽高
        if (doubleHW == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(5);
        }
        //是否居中
        if (alginCenter == "true") {
          response = await CzdPrint.SetEpsonSetAlignment(1);
        }
        if (align == "left") {
          response = await CzdPrint.SetEpsonSetAlignment(0);
        }
        if (align == "center") {
          response = await CzdPrint.SetEpsonSetAlignment(1);
        }
        if (align == "right") {
          response = await CzdPrint.SetEpsonSetAlignment(2);
        }
        // MsPrint.SetAlignment(align);
        // MsPrint.PrintString(content);
        response = await CzdPrint.PrintReceipt(content);
        if (!response.success) {
          return response;
        }
        if (marginLeft) {
          response = await CzdPrint.SetEpsonPrinterLeftMargin(0);
        }
        if (bold == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(0);
        }
        if (italic == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(0);
        }
        //是否倍高
        if (doubleH == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(0);
        }
        //是否倍宽
        if (doubleW == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(0);
        }
        //是否倍宽高
        if (doubleHW == "true") {
          response = await CzdPrint.SetEpsonPrinterMode(0);
        }
        //是否居中
        if (alginCenter == "true") {
          response = await CzdPrint.SetEpsonSetAlignment(0);
        }
        if (align == "center") {
          response = await CzdPrint.SetEpsonSetAlignment(0);
        }
        if (align == "right") {
          response = await CzdPrint.SetEpsonSetAlignment(0);
        }
      }
    }
    response = await CzdPrint.EpsonCutPaper(5);
    response = await CzdPrint.CloseEpsonPrinter();
    return response;
  };

  static _getStrJSonData = function(a:any) {
		var result:any = {};
		a = a.replace("{", "");
		a = a.replace("}", "");
		var jsonStr = a.split(",");
		for (let s of jsonStr) {
			var b = s.split(":");
			result[b[0]] = b[1];
		}
		return result;
	}

  static PrintLines = function (receiptContent: string) {
    console.log("receiptContent", receiptContent);
    if (receiptContent == null || receiptContent == undefined) {
      return Promise.reject("凭条内容不能为空");
    }
    var printJson = [];
    var jsonRegex = /^{\S+}/;
    var strList = receiptContent.split("|");
    for (let item of strList) {
      let dataJson = {content: item};
      if (item.indexOf("{") > -1) {
        const jsonStr = (jsonRegex.exec(item) || [""])[0];
        item = item.replace(jsonStr, "");
        dataJson = CzdPrint._getStrJSonData(jsonStr);
        dataJson.content = item;
      }
      printJson.push(dataJson);
    }
    console.log("printJson", printJson);
    return CzdPrint.PrintArry(printJson);
  };
}
