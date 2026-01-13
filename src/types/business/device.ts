import type { Component } from "vue"

// 设备状态类型
export interface DeviceStatus {
  status: 'normal' | 'abnormal' | 'loading'
  deviceName: string
  icon: Component
  message?: string
}

// 设备列表类型
export interface Devices {
  bankCardReader: DeviceStatus
  thermalPrinter: DeviceStatus
  pinPad: DeviceStatus
  idCardReader: DeviceStatus
}
