import { callOrther } from "@/utils/common/czdRequest";

export class DwUtil {
  /**
   * 显示键盘
   * @param mode 模式
   */
  static async Show(mode: "py26_num_hw" | "en26_num_hw" = "py26_num_hw") {
    try {
      const pamrs = [
        `mode(${mode})`, //模式
        "toolbar(1)",
        "moveable(0)",
        "pos(0,1920)",
        "size(100%,280)",
        "梅花(右上).png",
        "skin(white)",
        "show", //显示
      ];
      const paramsStr = pamrs.join("/");
      return await callOrther(`http://127.0.0.1:1606/${paramsStr}`, {});
    } catch (error) {
      console.error(error);
    }
  }

  /**
   * 隐藏键盘
   */
  static async Hide() {
    try {
      const pamrs = ["hide"];
      const paramsStr = pamrs.join("/");
      return await callOrther(`http://127.0.0.1:1606/${paramsStr}`, {});
    } catch (error) {
      console.error(error);
    }
  }
}
