// 设置 tab 缓存
import { Tab } from '../composables/tab-list'
import { getTabName, TAB_MAX_LENGTH } from './index'
import { getPathname, isPathname } from '../../../../../utils/url'

// tabs 缓存 key
export const TABS_CACHE_KEY = 'router-tabs-list'

export function setCacheTabs(tabs: Tab[]): void {
  const fullPathList = tabs.map(tab => tab.fullPath)

  sessionStorage.setItem(TABS_CACHE_KEY, JSON.stringify(fullPathList))
}

// 获取 tab 缓存
export function getCacheTabs(): Tab[] {
  let fullPathList: string[]

  try {
    fullPathList = JSON.parse(sessionStorage.getItem(TABS_CACHE_KEY) || '[]')
  } catch (e) {
    fullPathList = []
  }

  // 超出数量限制的丢弃
  fullPathList = fullPathList.slice(0, TAB_MAX_LENGTH)

  return fullPathList.map(path => ({
    name: getTabName(path),
    path: isPathname(path) ? path : getPathname(path),
    fullPath: path
  }))
}
