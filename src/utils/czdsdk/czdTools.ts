import { callCZDAjax, callCZDFunction } from '@/utils/common/czdRequest';
export class CzdTools {
  //获取mac地址 加ip
	static GetMac () {
		const {success,message,data} = callCZDAjax ({
            funcName: 'GetMac'
        })
        const retBody = {terminalMacList: '', terminalIpList: ''};
        if (success) {
            retBody.terminalMacList = (data.terminalMacList).toString();
            retBody.terminalIpList = (data.terminalIpList).toString();
        }
		return { success, message, ...retBody };
	}

    //获取ip地址
    static GetIP () {
        const {success,message,data = ''} = callCZDAjax ({
            funcName: 'GetIP'
        })
        let ip = '';
        if (success) {
            ip = data.toString();
        }
        return { success, message, ip };
    }

    //获取主机名
    static GetComputerName () {
        const {success,message,data = ''} = callCZDAjax ({
            funcName: 'GetComputerName'
        })
        let computerName = '';
        if (success) {
            computerName = data.toString();
        }
        return { success, message, computerName };
    }

    //获取landi配置
    static GetLandiConfig () {
        const {success,message,data = ''} = callCZDAjax ({
            funcPara: 'HardwareTest',
            funcName: 'GetLandiConfig'
        })
        let config = '';
        if (success) {
            config = data.toString();
        }
        return { success, message, config };
    }

    //获取终端号
    static GetHardwareSerialNo () {
        const {success,message,data = ''} = callCZDAjax ({
            funcName: 'GetHardwareSerialNo'
        })
        let terminalNo = '';
        if (success) {
            terminalNo = data.toString();
        }
        return { success, message, terminalNo };
    }
    //获取终端类型
    static GetTmlType () {
        const {success,message,data = ''} = callCZDAjax ({
            funcName: 'GetTmlType'
        })
        let terminalType = '';
        if (success) {
            terminalType = data.toString();
        }
        return { success, message, terminalType };
    }
    //获取终端操作员号
    static GetOperatorNo (str:string = "0") {
        const {success,message,data = ''} = callCZDAjax ({
            funcName: 'GetOperatorNo',
            funcPara: str
        })
        let operatorNo = '';
        if (success) {
            operatorNo = data.toString();
        }
        return { success, message, operatorNo };
    }

    /**
     * 读取配置文件
     * @param Root 节点名称
     * @param Item 项名称
     * @returns 
     */
    static ReadConfigByItem (Root:string = '',Item:string = '') {
        return callCZDAjax ({
            funcName: 'ReadConfigByItem',
            options: {
                Root,
                Item
            }
        })
    }

    //写终端日志
    static WriteLog (str:string = '') {
        return callCZDFunction ({
            funcName: 'WriteLog',
            funcPara: str
        },true)
    }

    //调用cmd方法
    static StartApplicationCmd (path:string) {
        return callCZDFunction ({
            funcName: 'StartApplicationCmd',
            funcPara: path
        })
    }

    //请求Http方法(转发http请求)
    static async HttpEntry (str:string) {
        return await callCZDFunction ({
            funcName: 'HttpEntry',
            funcPara: str
        })
    }

    // 打开灯光
    static OpenLight (type:string) {
        return callCZDAjax ({
            funcName: 'OpenLight',
            funcPara: type
        })
    }

    // 关闭灯光
    static CloseLight (type:string) {
        return callCZDAjax ({
            funcName: 'CloseLight',
            funcPara: type
        })
    }

    // 检测密码键盘
    static CheckESAM () {
        return callCZDAjax ({
            funcName: 'CheckESAM'
        })
    }

    // 开启密码键盘明文输入
    static StartKeyboard () {
        return callCZDAjax ({
            funcName: 'StartKeyboard'
        })
    }
    // 关闭密码键盘明文输入
    static StopKeyboard () {
        return callCZDAjax ({
            funcName: 'StopKeyboard'
        })
    }

    // 检测惠普打印机
    static CheckHpPrinter () {
        return callCZDAjax ({
            funcName: 'CheckHPPrinterStatus'
        });
    }

    // 清除惠普打印机
    static DeleteHpPrinterJobs () {
        return callCZDAjax ({
            funcName: 'DeleteHpPrinterJobs'
        })
    }

    // 检测读卡器(银行卡)
	static CheckCardReader = function() {
        return callCZDAjax ({
            funcName: 'CheckCardReader'
        })
	}

	// 打开读卡器(银行卡)
	static OpenCardReader = function() {
		return callCZDAjax ({
            funcName: 'OpenCardReader'
        })
	}

	// 关闭读卡器(银行卡)
	static CloseCardReader = function() {
		return callCZDAjax ({
            funcName: 'CloseCardReader'
        })
	}

    /**
     * 写配置文件
     * @param nodeName 节点名称
     * @param fieldName 字段名称
     * @param writeData 写入值
     * @param fileRoute 文件路径
     * @returns 
     */
    static WriteConfigItem (nodeName:string = '',fieldName='',writeData: string = '',fileRoute:string = 'C:\\landi\\CREATE_CARD\\zzjConfig.txt') {
        return callCZDAjax ({
            funcName: 'WriteConfigItem',
            funcPara:[fileRoute, nodeName, fieldName].join('|'),
            options:{
                "WritePara":writeData
            }
        });
    }

    /**
     * 读配置文件
     * @param nodeName 节点名称
     * @param fieldName 字段名称
     * @param fileRoute 文件路径
     * @returns 
     */
    static ReadConfigItem (nodeName:string = '',fieldName:string='',fileRoute:string = 'C:\\landi\\CREATE_CARD\\zzjConfig.txt') {
        return callCZDAjax ({
            funcName: 'ReadConfigItem',
            funcPara:[fileRoute, nodeName, fieldName].join('|'),
        })
    }

}