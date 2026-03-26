import { computed, ComputedRef } from 'vue'
import router from '@/router'
import { getMenuByPath } from '@/menu-data'
import { DEFAULT_TAB_NAME } from './config'

// 根据 fullPath 获取对应的菜单项
export const getTabMenu = (fullPath: string) => {
  const path = fullPath.split('?')[0]
  return getMenuByPath(path)
}

// 根据 fullPath 获取 tab 名称（返回 ComputedRef 以支持响应式）
export const getTabName = (fullPath: string): ComputedRef<string> => {
  const menu = getTabMenu(fullPath)
  return computed(() => menu?.name || DEFAULT_TAB_NAME)
}

// 根据 path 从路由表中获取路由记录
export function getRoute(path: string) {
  return router.getRoutes().find(r => r.path === path)
}

// 根据 path 获取路由匹配的组件名（用于 keep-alive exclude）
export function getRouteComponentName(path: string): string {
  const route = getRoute(path)
  return (route?.meta?._componentName as string) || ''
}

export * from './config'
export * from './tab-guard'
export * from './tab-local-cache'
export * from './tab-close'
export { useTabTitle } from '../composables/use-tab-title'
export { clearCustomTitle as resetTabTitle } from './tab-title-store'
