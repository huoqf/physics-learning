/**
 * @file src/assets/assets.d.ts
 * @description 静态资产模块声明: 允许以默认导入方式获取 Vite 资源 URL 字符串。
 */

declare module '*.svg' {
  const src: string
  export default src
}

declare module '*.png' {
  const src: string
  export default src
}

declare module '*.jpg' {
  const src: string
  export default src
}
