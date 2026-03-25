import router from '../../../../../router'

export type CloseEndStatus = 0 | 1 // 0 关闭成功、1 页签不存在
export type Close = (path: string, end?: (status: CloseEndStatus) => void) => void

let closeTabUtil: Close | null = null

// 设置 关闭 tab 工具函数
export function setCloseTabUtil(close: typeof closeTabUtil): void {
  closeTabUtil = close
}

// 暴露的 关闭 tab API
export type CloseTab = (path?: string) => Promise<CloseEndStatus>

/*
* 关闭 tab
*
* @params {string} path - 路由 path
* */
export const closeTab: CloseTab = path => new Promise((resolve, reject) => {
  if (!closeTabUtil) {
    reject(new Error('routerTabs 未初始化完成'))
    return
  }

  // 未传时默认关闭当前页签
  if (!path) {
    path = router.currentRoute.value.path || ''
  }

  closeTabUtil(path, (status) => {
    resolve(status)
  })
})
