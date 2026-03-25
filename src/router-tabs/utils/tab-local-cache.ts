import { computed } from 'vue'
import { TAB_MAX_LENGTH, DEFAULT_TAB_NAME } from './config'
import { getMenuByPath } from '@/menu-data'

export interface CachedTab {
  name: any
  path: string
  fullPath: string
}

const TABS_CACHE_KEY = 'router-tabs-list'

function getPathname(url: string): string {
  try {
    return new URL(url, window.location.href).pathname
  } catch {
    return url
  }
}

function isPathname(str: string): boolean {
  return str.startsWith('/')
}

function getTabName(fullPath: string) {
  const menu = getMenuByPath(fullPath)
  return computed(() => menu?.name || DEFAULT_TAB_NAME)
}

export function setCacheTabs(tabs: { fullPath: string }[]): void {
  const fullPathList = tabs.map(tab => tab.fullPath)
  sessionStorage.setItem(TABS_CACHE_KEY, JSON.stringify(fullPathList))
}

export function getCacheTabs(): CachedTab[] {
  let fullPathList: string[]
  try {
    fullPathList = JSON.parse(sessionStorage.getItem(TABS_CACHE_KEY) || '[]')
  } catch {
    fullPathList = []
  }

  fullPathList = fullPathList.slice(0, TAB_MAX_LENGTH)

  return fullPathList.map(fullPath => ({
    name: getTabName(fullPath),
    path: isPathname(fullPath) ? fullPath : getPathname(fullPath),
    fullPath
  }))
}
