/// <reference types="vite/client" />
/// <reference types="jquery" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'vite/client' {
  import type { ViteEnv } from './types/system/env'
  interface ImportMetaEnv extends ViteEnv {}
}

// 全局变量声明
declare global {
  interface Window {
    $: JQueryStatic
    jQuery: JQueryStatic
  }

  // 全局jQuery变量
  const $: JQueryStatic
  const jQuery: JQueryStatic
}
