import { IcbcPay } from "./icbcPay";
import { useTerminalStore } from "@/stores";
import { TaskScheduler } from "@/utils";
export class PaymentUtil {
  private static taskScheduler = new TaskScheduler({ parallelCount: 1 });

  static async pay(params: PayRequest) {
    const terminalStore = useTerminalStore();
    params.terminalNo = terminalStore.terminalInfo.terminalNo;
    if (terminalStore.terminalInfo.bankName === "ICBC") {
      const res = await IcbcPay.pay(params);
      return { ...res, bankName: terminalStore.terminalInfo.bankName };
    }
    return Promise.reject(
      new Error("银行[" + terminalStore.terminalInfo.bankName + "]暂不支持")
    );
  }

  /**
   * 查询订单
   * @param referenceNo 参考号
   * @param bankOrderNo 银行订单号
   * @param pendingCallBack 待处理回调
   */
  static async queryOrder(
    referenceNo: string,
    bankOrderNo: string,
    pendingCallBack?: () => void
  ) {
    PaymentUtil.pay({
      referenceNo,
      bankOrderNo,
      payType: "OFFLINE_QUERY",
    })
      .then((res) => {
        return res;
      })
      .catch((err) => {
        console.log(err);
        if (pendingCallBack) {
          pendingCallBack();
        }
        PaymentUtil.taskScheduler.add(
          () => {
            return PaymentUtil.queryOrder(
              referenceNo,
              bankOrderNo,
              pendingCallBack
            );
          },
          {
            delay: 2000,
          }
        );
      });
  }
}