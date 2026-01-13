// composables/useYW.ts
import { ref } from 'vue';

export const useYW = () => {
  const loading = ref(false);
  const error = ref<null | string>(null);
  const data = ref<any>(null);
  const isYWReady = ref(false);
  const message = ref('');

  // 检查 YW 对象是否可用
  const isYWAvailable = (): boolean => {
    return typeof window !== 'undefined' && !!window.YW;
  };

  // 初始化
  const initYW = async (): Promise<boolean> => {
    if (!isYWAvailable()) {
      message.value = 'YW 未正确加载！';
      console.error('未正确加载！');
      return false;
    }

    loading.value = true;

    return new Promise((resolve) => {
      console.error('正确加载！');
      window.YW.init({
        appId: '10474040659642992877045915',
        isvId: '104866385970',
        serverPublicKey:
          '0425E532B0333F40C2E8B4905D2AE8A31E690CDBA12E0EE20B85888DC73FA6D7EDEA86450A1459B94705CE77BF305D91666F5B8FF85CB8315F8D1CD4744F664955',
        isvPrivateKey:
          '00DD91037A82F968699B9EC6E0A19B6D1C83850DBDBADF1B99A4227612980BDDF0',
        isvSecretKey: '61233138373930303639353236393337',
        success: (res) => {
          message.value = res.serialNumber || '初始化成功';
          // console.log('初始化成功', res);
          console.error(`初始化成功${res}`);
          console.error(res);
          loading.value = false;
          isYWReady.value = true;
          resolve(true);
        },
        fail: (err) => {
          console.error(`初始化失败${err.message}`);
          message.value = `${err.code} ${err.message}`;
          console.error('初始化失败');
          console.error('初始化失败');
          loading.value = false;
          isYWReady.value = false;
          resolve(false);
        },
      });
    });
  };

  // 获取序列号
  const getSerialNumber = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!isYWAvailable()) {
        reject(new Error('YW对象未初始化'));
        return;
      }

      loading.value = true;
      error.value = null;

      window.YW.getSerialNumber({
        success: (result: string) => {
          loading.value = false;
          data.value = result;
          resolve(result);
        },
        fail: (err: any) => {
          loading.value = false;
          error.value = err.message || '获取序列号失败';
          reject(new Error(err.message));
        },
      });
    });
  };

  // 获取医保号码
  const getYBNumber = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!isYWAvailable()) {
        reject(new Error('YW对象未初始化'));
        return;
      }

      loading.value = true;
      error.value = null;

      window.YW.getYBNumber({
        success: (result: string) => {
          loading.value = false;
          data.value = result;
          resolve(result);
        },
        fail: (err: any) => {
          loading.value = false;
          error.value = err.message || '获取医保号码失败';
          reject(new Error(err.message));
        },
      });
    });
  };

  // 人脸识别获取授权号
  const getAuthNoByFace = (config: any): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!isYWAvailable()) {
        reject(new Error('YW对象未初始化'));
        return;
      }

      loading.value = true;
      error.value = null;

      window.YW.getAuthNoByFace({
        ...config,
        success: (result: string) => {
          loading.value = false;
          data.value = result;
          resolve(result);
        },
        fail: (err: any) => {
          loading.value = false;
          error.value = err.message || '人脸识别失败';
          reject(new Error(err.message));
        },
      });
    });
  };

  // 扫描二维码
  const getScanCode = (config: any): Promise<any> => {
    return new Promise((resolve, reject) => {
      if (!isYWAvailable()) {
        reject(new Error('YW对象未初始化'));
        return;
      }

      loading.value = true;
      error.value = null;

      window.YW.getScanCode({
        ...config,
        success: (result: any) => {
          loading.value = false;
          data.value = result;
          resolve(result);
        },
        fail: (err: any) => {
          loading.value = false;
          error.value = err.message || '扫描失败';
          reject(new Error(err.message));
        },
      });
    });
  };
  // 读身份证
  const getUserInfoByIdcard = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!isYWAvailable()) {
        reject(new Error('YW对象未初始化'));
        return;
      }
      loading.value = true;
      error.value = null;

      window.YW.getUserInfoByIdcard({
        success: (result: string) => {
          loading.value = false;
          data.value = result;
          resolve(result);
        },
        fail: (err: any) => {
          loading.value = false;
          error.value = err.message || '读取身份证失败';
          reject(new Error(err.message));
        },
      });
    });
  };

  // 打印
  const print = (config: any): Promise<any> => {
    return new Promise((resolve, reject) => {
      if (!isYWAvailable()) {
        reject(new Error('YW对象未初始化'));
        return;
      }

      loading.value = true;
      error.value = null;

      window.YW.print({
        ...config,
        success: (result: any) => {
          loading.value = false;
          data.value = result;
          resolve(result);
        },
        fail: (err: any) => {
          loading.value = false;
          error.value = err.message || '打印失败';
          reject(new Error(err.message));
        },
      });
    });
  };

  return {
    // 状态
    loading,
    error,
    data,

    // 方法
    isYWAvailable,
    initYW,
    getSerialNumber,
    getYBNumber,
    getAuthNoByFace,
    getScanCode,
    print,
    getUserInfoByIdcard,
    // 可以继续添加其他方法...
  };
};
