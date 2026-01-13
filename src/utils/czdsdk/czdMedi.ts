import { callCZDAjax, callCZDFunction } from '@/utils/common/czdRequest';
import { mediObject } from '@/config';
import { CzdTools } from './czdTools';
import { Common } from '@/utils/common/common';

export class CzdMedi {
    //开启异步读卡
    /**	
     * readFlag：0-脱机1-联机
     * timeout：异步线程的整个超时时间
     * url：联机读卡参数，传入初始的ur1，脱机可传空
     * user：联机读卡参数，传入初始的user，脱机可传空
     * backcard : 是否退卡标志，若有传入，则1一代表外部控制读卡0一读到卡信息立即退卡 默认为自动退卡
     * @param {Object} parms
     */
    static StartReadSSCardAsyn(readFlag: string = '1', timeout: string = '60', url: string = mediObject.url,
        user: string = '620100', backcard: string = '0', hmsFlag: string = '0'
    ) {
        const funcPara = [readFlag, timeout, url, user, backcard, hmsFlag].join('|')
        return callCZDAjax({
            funcName: 'StartReadSSCardAsyn',
            funcPara
        })
    }

    //查询异步读卡结果
    static async QueryCardReadAsyn() {
        return callCZDFunction({
            funcName: 'QueryCardReadAsyn'
        })
    }

    //停止异步读卡
    static StopReadCardAsyn() {
        return callCZDAjax({
            funcName: 'StopReadCardAsyn'
        })
    }

    //校验医保密码
    static VerifyYBPZPass(pHospcode: string = mediObject.pHospcode, pIdcard: string = '', pAdmdvs: string = mediObject.pAdmdvs,
        url: string = mediObject.url, user: string = '620100') {

        //先检测密码键盘 如果失败直接返回
        var checkRes = CzdTools.CheckESAM();
        if (!checkRes.success) {
            return Promise.reject(checkRes.message);
        }
        const { success, message, data } = callCZDAjax({
            funcName: 'VerifyYBPZPass',
            options: {
                pHospcode,
                pIdcard,
                pAdmdvs,
                url,
                user
            }
        })
        const resultData = data.toString();
        return { success, message, data: resultData };
    }

    //修改医保密码
    static ChangeYBPZPass(parms: Object) {
        const finalParms = Object.assign({
            pHospcode: mediObject.pHospcode,
            pIdcard: '62242719920617041X',
            pName: '孙科峰', //姓名
            pAdmdvs: mediObject.pAdmdvs,
            url: mediObject.url,
            user: '620100',
        }, parms)
        //先检测密码键盘 如果失败直接返回
        var checkRes = CzdTools.CheckESAM();
        if (!checkRes.success) {
            return Promise.reject(checkRes.message);
        }
        const { success, message, data } = callCZDAjax({
            funcName: 'ChangeYBPZPass',
            options: finalParms
        })
        const resultData = data.toString();
        return { success, message, data: resultData };
    }

    //医保电子凭证
    static async NationEcTrans(parms: Object,transType: string = "ec.query") {
        const inDataData = Object.assign({
            businessType: '01101',
            deviceType: '',
            officeId: '32760',
            officeName: '消化内科',
            operatorId: 'test001',
            operatorName: '超级管理员',
            orgId: mediObject.orgId,
        }, parms)
        //先检测密码键盘 如果失败直接返回
        var checkRes = CzdTools.CheckESAM();
        if (!checkRes.success) {
            return Promise.reject(checkRes.message);
        }
        return callCZDFunction({
            funcName: 'NationEcTrans',
            options: {
                InData: {
                    data: inDataData,
                    orgId: mediObject.orgId,
                    transType: transType
                },
                HttpUrl: mediObject.HttpUrl
            }
        })
    }

    //医保人脸认证
    static _NationEcTransAuth(parms: Object,transType: string = "cn.nhsa.ec.auth") {
        const inDataData = Object.assign({
            businessType: '01101',
            officeId: '32760',
            officeName: '消化内科',
            operatorId: 'test001',
            operatorName: '超级管理员',
            orgId: mediObject.orgId,
            outBizNo: Common.nextMeId(mediObject.orgId)
        }, parms)
        return CzdMedi.NationEcTrans(inDataData,transType)
    }

    //医保人脸身份获取
    static async NationEcTransGetInfo(parms: Object,transType: string = "cn.nhsa.auth.check") {
        const inDataData = Object.assign({
            authNo: '',
            businessType: '01101',
            officeId: '32760',
            officeName: '消化内科',
            operatorId: 'test001',
            operatorName: '超级管理员',
            orgId: mediObject.orgId,
            outBizNo: Common.nextMeId(mediObject.orgId)
        }, parms)
        const authRes = await CzdMedi._NationEcTransAuth({})
        let resultData = authRes?.data;
        if (typeof resultData === 'object') {
            if (resultData.authNo !== "") {
                inDataData.authNo = resultData.authNo;
                return CzdMedi.NationEcTrans(inDataData,transType);
            }
        }
        return Promise.reject("医保人脸认证失败");
    }
}