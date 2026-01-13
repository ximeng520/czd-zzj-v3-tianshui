import { callCZDAjax,callCZDFunction } from '@/utils/common/czdRequest';

export class CzdIdCard {
    
    /**
     * 检查身份证读卡器
     * @param idCard 身份证号
     * @returns 
     */
    static CheckIdCardReader() {
        return callCZDAjax ({
            funcName: 'CheckIdCardReader'
        });
    }

    /**
     * 打开身份证读卡器
     * @returns 
     */
    static async OpenIdCardReader() {
        return callCZDAjax ({
            funcName: 'OpenIdCardReader'
        });
    }

    /**
     * 关闭身份证读卡器
     * @returns 
     */
    static async CloseIdCardReader() {
        return callCZDAjax ({
            funcName: 'CloseIdCardReader'
        });
    }

    /**
     * 读取身份证信息
     * @param timeout 超时时间，单位秒
     * 调用一次的超时时间（以秒为单位），此值建议不超过3秒
     * @param isImgs 是否返回身份证照片
     * 如果为true，返回的data中包含Base64编码的照片字符串
     * @returns 
     */
    static async ReadIdCardInfo(timeout: number = 1,isImgs: boolean = false) {
        const {success,message,data} = await callCZDFunction ({
            funcName: 'readIDCard',
            funcPara: timeout,
            options: {
                PhotoNoSend: isImgs ? '1' : '0'
            }
        });
        if (success && data.IDCardNo) {
            return {
                success,
                message,
                data
            };
        }
        return {
            success: false,
            message: message || '读取身份证信息失败',
            data: {}
        };
    }

    /**
     * 异步读取身份证信息
     * @param timeout 超时时间，单位秒
     * 调用一次的超时时间（以秒为单位），此值建议不超过3秒
     * @param isImgs 是否返回身份证照片
     * 如果为true，返回的data中包含Base64编码的照片字符串
     * @returns 
     */
    static StartReadIDCardAsyn(timeout: number = 30,isImgs: boolean = false) {
        return callCZDAjax ({
            funcName: 'StartReadIDCardAsyn',
            funcPara: timeout.toString() + "|" + (isImgs ? '1' : '0')
        });
    }


    /**
     * 查询异步读取身份证信息
     * @returns 
     */
    static async QueryIDCardAsyn() {
        const {success,message,data} = await callCZDFunction ({
            funcName: 'QueryIDCardAsyn'
        });
        if (success && data.IDCardNo) {
            return {
                success,
                message,
                data
            };
        }
        return {
            success: false,
            message: message || '读取身份证信息失败',
            data: {}
        };
    }

    /**
     * 停止异步读取身份证信息
     * @returns 
     */
    static async StopReadIDCardAsyn() {
        return callCZDAjax ({
            funcName: 'StopReadIDCardAsyn'
        });
    }
    
}