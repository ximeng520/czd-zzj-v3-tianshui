

/**
 * Fetch 工具类
 * 提供带超时控制的 fetch 请求功能
 */
export class FetchUtil {
  // 默认超时时间 (毫秒)
  private static readonly DEFAULT_TIMEOUT = 10000;

  // 创建带超时控制的 fetch 请求
  private static async fetchWithTimeout(
    url: string,
    config: FetchConfig = {}
  ): Promise<Response> {
    const { timeout = this.DEFAULT_TIMEOUT, ...fetchConfig } = config;

    const controller = new AbortController();
    const signal = controller.signal;

    // 设置超时定时器
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, { ...fetchConfig, signal });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new Error(`Request timed out after ${timeout}ms`);
      }
      throw error;
    }
  }

  // 解析响应数据
  private static async parseResponse<T = any>(response: Response): Promise<FetchResponseData<T>> {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    try {
      const data = await response.json();
      return data as FetchResponseData<T>;
    } catch (error) {
      throw new Error('Failed to parse response data');
    }
  }

  // GET 请求
  static async get<T = any>(
    url: string,
    config: FetchConfig = {}
  ): Promise<FetchResponseData<T>> {
    const response = await this.fetchWithTimeout(url, {
      ...config,
      method: 'GET'
    });
    return this.parseResponse<T>(response);
  }

  // POST 请求
  static async post<T = any>(
    url: string,
    data?: any,
    config: FetchConfig = {}
  ): Promise<FetchResponseData<T>> {
    const response = await this.fetchWithTimeout(url, {
      ...config,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=utf-8',
        ...config.headers
      },
      body: data ? JSON.stringify(data) : undefined
    });
    return this.parseResponse<T>(response);
  }

  // PUT 请求
  static async put<T = any>(
    url: string,
    data?: any,
    config: FetchConfig = {}
  ): Promise<FetchResponseData<T>> {
    const response = await this.fetchWithTimeout(url, {
      ...config,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json;charset=utf-8',
        ...config.headers
      },
      body: data ? JSON.stringify(data) : undefined
    });
    return this.parseResponse<T>(response);
  }

  // DELETE 请求
  static async delete<T = any>(
    url: string,
    config: FetchConfig = {}
  ): Promise<FetchResponseData<T>> {
    const response = await this.fetchWithTimeout(url, {
      ...config,
      method: 'DELETE'
    });
    return this.parseResponse<T>(response);
  }

  // PATCH 请求
  static async patch<T = any>(
    url: string,
    data?: any,
    config: FetchConfig = {}
  ): Promise<FetchResponseData<T>> {
    const response = await this.fetchWithTimeout(url, {
      ...config,
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json;charset=utf-8',
        ...config.headers
      },
      body: data ? JSON.stringify(data) : undefined
    });
    return this.parseResponse<T>(response);
  }
}

// 导出默认实例
export default FetchUtil;