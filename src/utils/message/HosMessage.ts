import { ElMessage } from "element-plus";

export class HosMessage {
  static showMessage(
    message: string,
    type: "success" | "error" | "warning" | "info" = "info"
  ) {
    ElMessage({
      customClass: "hos-message",
      message,
      type,
      offset: window.innerHeight * 0.3 + 100,
    });
  }
  static showSuccess(message: string) {
    this.showMessage(message, "success");
  }
  static showError(message: string) {
    this.showMessage(message, "error");
  }
  static showWarning(message: string) {
    this.showMessage(message, "warning");
  }
}
