/**
 * Base64 编解码工具类
 * 使用 js-base64 包实现
 */
import { Base64 } from 'js-base64';
import { Common } from './common';

export class Base64Util {
  /**
   * Base64 编码
   * @param str 要编码的字符串
   * @returns Base64 编码后的字符串
   */
  static encode(str: string): string {
    try {
      return Base64.encode(str);
    } catch (error) {
      console.error('Base64 编码错误:', error);
      return "";
    }
  }

  static encodeObject(str: any): string {
    try {
      return Common.isJson(str) ? Base64.encode(JSON.stringify(str)) : Base64.encode(str);
    } catch (error) {
      console.error('Base64 编码错误:', error);
      return "";
    }
  }

  /**
   * Base64 解码
   * @param str Base64 编码的字符串
   * @returns 解码后的原始字符串
   */
  static decode(str: string): string {
    try {
      return Base64.decode(str);
    } catch (error) {
      console.error('Base64 解码错误:', error);
      throw new Error('Base64 解码失败');
    }
  }

   /**
   * Base64 解码
   * @param str Base64 编码的字符串
   * @returns 解码后的原始字符串
   */
  static decodeJson(str: string): any {
    try {
      const jsonStr = Base64.decode(str);
      return Common.isJson(jsonStr) ? JSON.parse(jsonStr) : jsonStr
    } catch (error) {
      return "";
    }
  }

  /**
   * 安全的 Base64 编码（URL 安全）
   * @param str 要编码的字符串
   * @returns URL 安全的 Base64 编码字符串
   */
  static encodeUrlSafe(str: string): string {
    try {
      return Base64.encodeURI(str);
    } catch (error) {
      console.error('Base64 URL 安全编码错误:', error);
      throw new Error('Base64 URL 安全编码失败');
    }
  }

  /**
   * 安全的 Base64 解码（URL 安全）
   * @param str URL 安全的 Base64 编码字符串
   * @returns 解码后的原始字符串
   */
  static decodeUrlSafe(str: string): string {
    try {
      return Base64.decode(str);
    } catch (error) {
      console.error('Base64 URL 安全解码错误:', error);
      throw new Error('Base64 URL 安全解码失败');
    }
  }

  /**
   * 将 ArrayBuffer 转换为 Base64 字符串
   * @param buffer ArrayBuffer 对象
   * @returns Base64 编码字符串
   */
  static arrayBufferToBase64(buffer: ArrayBuffer): string {
    try {
      return Base64.fromUint8Array(new Uint8Array(buffer));
    } catch (error) {
      console.error('ArrayBuffer 转 Base64 错误:', error);
      throw new Error('ArrayBuffer 转 Base64 失败');
    }
  }

  /**
   * 将 Base64 字符串转换为 ArrayBuffer
   * @param base64 Base64 编码字符串
   * @returns ArrayBuffer 对象
   */
  static base64ToArrayBuffer(base64: string): ArrayBuffer {
    try {
      return Base64.toUint8Array(base64).buffer as ArrayBuffer;
    } catch (error) {
      console.error('Base64 转 ArrayBuffer 错误:', error);
      throw new Error('Base64 转 ArrayBuffer 失败');
    }
  }

  /**
   * 检查字符串是否为有效的 Base64 编码
   * @param str 要检查的字符串
   * @returns 是否为有效的 Base64 编码
   */
  static isValidBase64(str: string): boolean {
    try {
      this.decode(str);
      return true;
    } catch {
      return false;
    }
  }
}

// 默认导出
export default Base64Util;