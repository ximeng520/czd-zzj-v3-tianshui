import { defineStore } from "pinia";
import { login, loginOut } from "@/api";

export const useTerminalStore = defineStore("terminal", {
  state: () => ({
    terminalInfo: {} as TerminalInfo,
    userCardInfo: {} as UserCardInfo,
    token: "",
  }),
  actions: {
    // ✅ 登录
    async login(loginParams: LoginParams) {
      const res = await login<{ token: string; sysTerminalInfo: TerminalInfo }>(
        loginParams
      );
      this.token = res.token;
      this.terminalInfo = res.sysTerminalInfo;
      this.userCardInfo = {} as UserCardInfo;
      return res;
    },

    // ✅ 退出登录
    async loginOut() {
      this.resetUserCardInfo();
      await loginOut();
    },

    // ✅ 更新用户卡片信息
    updateUserCardInfo(userCardInfo: UserCardInfo): void {
      this.userCardInfo = userCardInfo;
    },

    //     // ✅ 更新用户卡片信息
    // updateUserCardInfo(userCardInfo: UserCardInfo): void {
    //   this.userCardInfo = userCardInfo;
    // },

    // ✅ 更新终端信息
    updateTerminalInfo(terminalInfo: TerminalInfo): void {
      this.terminalInfo = terminalInfo;
    },

    // ✅ 重置用户卡片信息
    resetUserCardInfo(): void {
      this.userCardInfo = {} as UserCardInfo;
    },

    reset(): void {
      this.terminalInfo = {} as TerminalInfo;
      this.userCardInfo = {} as UserCardInfo;
      this.token = "";
    },
  },
  persist: true,
});
