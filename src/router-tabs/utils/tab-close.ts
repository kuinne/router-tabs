import router from '@/router'

export type CloseEndStatus = 0 | 1 // 0 关闭成功、1 页签不存在
export type Close = (path: string, end?: (status: CloseEndStatus) => void) => void

let closeTabUtil: Close | null = null

// 由 tab-list 初始化完成后注入真实的关闭函数
export function setCloseTabUtil(close: Close): void {
  closeTabUtil = close
}

export type CloseTab = (path?: string) => Promise<CloseEndStatus>

/**
 * 程序化关闭指定路径的 tab
 * @param path 路由 path，不传则关闭当前激活的 tab
 */
export const closeTab: CloseTab = path => new Promise((resolve, reject) => {
  if (!closeTabUtil) {
    reject(new Error('routerTabs 尚未初始化，请在组件挂载后调用'))
    return
  }

  if (!path) {
    path = router.currentRoute.value.path || ''
  }

  closeTabUtil(path, (status) => {
    resolve(status)
  })
})
