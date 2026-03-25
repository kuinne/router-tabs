import { ComponentInternalInstance, getCurrentInstance } from 'vue'
import router from '@/router'

export type BeforeTabClose = (
  next: () => void,
  toHere: () => void
) => void

interface TabGuardRecord {
  tabCloseGuard: BeforeTabClose
  componentInstance: ComponentInternalInstance
}

export type OnBeforeTabClose = (tabCloseGuard: BeforeTabClose) => void

// tab 关闭守卫集合：key 为路由 path
const tabGuardMap: Record<string, TabGuardRecord[]> = {}

// 清空所有 tab 关闭守卫（退出登录等场景使用）
export const cleanTabGuard = (): void => {
  Object.keys(tabGuardMap).forEach(key => delete tabGuardMap[key])
}

// 组合式 API：在当前组件中注册 tab 关闭前守卫
export const onBeforeTabClose: OnBeforeTabClose = (tabCloseGuard) => {
  const componentInstance = getCurrentInstance()
  if (!componentInstance) return

  const tabGuardRecord = { tabCloseGuard, componentInstance }

  // 使用 location.pathname 作为 key（避免子应用路由未同步的问题，此处等价于 route.path）
  const tabGuardKey = window.location.pathname

  if (tabGuardMap[tabGuardKey]) {
    tabGuardMap[tabGuardKey].push(tabGuardRecord)
  } else {
    tabGuardMap[tabGuardKey] = [tabGuardRecord]
  }
}

// 执行指定路由的 tab 关闭守卫链
export function runBeforeTabClose(
  path: string,
  next: () => void,
  multiView = false
): void {
  const guardList = tabGuardMap[path] || []

  const toHere = () => {
    if (multiView) {
      router.push(path)
    }
  }

  const call = () => {
    if (guardList.length === 0) {
      next()
      delete tabGuardMap[path]
      return
    }

    const { tabCloseGuard, componentInstance } = guardList[0] as TabGuardRecord

    tabCloseGuard.call(componentInstance, () => {
      guardList.shift()
      call()
    }, toHere)
  }

  call()
}
