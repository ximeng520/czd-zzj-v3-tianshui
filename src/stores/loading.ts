import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', {
  state: () => ({
    // 全局加载状态
    global: false,
    // 请求加载状态计数（用于处理并发请求）
    requestCount: 0,
    
    // 页面加载状态
    page: false
  }),
  
  getters: {
    // 判断是否有请求正在加载中
    isRequestLoading: (state): boolean => state.requestCount > 0,
    // 判断是否有任何加载状态
    isLoading: (state): boolean => state.global || state.requestCount > 0 || state.page
  },
  
  actions: {
    // 显示全局加载
    showGlobal(): void {
      this.global = true
    },
    
    // 隐藏全局加载
    hideGlobal(): void {
      this.global = false
    },
    
    // 显示请求加载（并发请求计数）
    showRequest(): void {
      this.requestCount++
    },
    
    // 隐藏请求加载（并发请求计数）
    hideRequest(): void {
      if (this.requestCount > 0) {
        this.requestCount--
      }
    },
    
    // 显示页面加载
    showPage(): void {
      this.page = true
    },
    
    // 隐藏页面加载
    hidePage(): void {
      this.page = false
    },
    
    // 重置所有加载状态
    reset(): void {
      this.global = false
      this.requestCount = 0
      this.page = false
    }
  }
})