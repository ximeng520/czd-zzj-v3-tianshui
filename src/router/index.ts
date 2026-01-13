import { createRouter, createWebHistory } from 'vue-router'
import type { Router } from 'vue-router'
import { useLoadingStore, useTerminalStore } from "@/stores";

import routes from './core'
import routeAutos from './hos'
console.log(routeAutos)
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...routes, ...routeAutos],
})

function setupCommonGuard(router: Router) {
  const loadedPaths = new Set<string>()
  // ✅ beforeEach 必须是 async
  router.beforeEach(async (to, _from, next) => {
    const terminalStore = useTerminalStore()
    const loadingStore = useLoadingStore()
    console.log("terminalStore.token", (terminalStore.token || "").length)
    // 如果是登录页，直接放行
    // if (to.path === '/check') {
    //   next()
    //   return
    // }
    // // 如果没有 token，重定向到登录页
    // if (to.path !== '/check' && !terminalStore.token) {
    //   next({ path: '/check' })
    //   return
    // }
    to.meta.loaded = loadedPaths.has(to.path)
    console.log("to.path",to.path)
    if (!to.meta.loaded && !loadingStore.isLoading && !loadingStore.isRequestLoading) {
      loadingStore.showPage()
    }
    next() // 必须调用！
  })

  // ✅ afterEach 也可以是 async（用于 await 动态导入）
  router.afterEach(async (to) => {
    loadedPaths.add(to.path)
    const { useLoadingStore } = await import('@/stores')
    const loadingStore = useLoadingStore()
    if (loadingStore.isLoading || loadingStore.isRequestLoading) {
      loadingStore.hidePage()
      loadingStore.hideRequest()
    }
  })
}

setupCommonGuard(router)

export default router