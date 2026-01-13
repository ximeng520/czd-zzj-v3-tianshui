// types/yw.d.ts
declare global {
  interface Window {
    YW: {
      // 其他方法根据实际需要添加类型声明
      [key: string]: any;

      activeECByFace: (config: {
        fail: (error: any) => void;
        success: (data: any) => void;
      }) => void;

      getAuthNoByFace: (config: {
        fail: (error: any) => void;
        success: (data: string) => void;
      }) => void;

      getSerialNumber: (config: {
        fail: (error: any) => void;
        success: (data: string) => void;
      }) => void;

      getUserInfoByIdcard: (config: {
        fail: (error: any) => void;
        success: (data: any) => void;
      }) => void;

      getYBNumber: (config: {
        fail: (error: any) => void;
        success: (data: string) => void;
      }) => void;

      init: (config: YWInitConfig) => void;
    };
  }
  interface YWInitConfig {
    appId: string;
    isvId: string;
    serverPublicKey: string;
    isvPrivateKey: string;
    isvSecretKey: string;
    success: (res: any) => void;
    fail: (err: YWError) => void;
  }
  interface YWError {
    code: number | string;
    message: string;
  }
}

export {};
