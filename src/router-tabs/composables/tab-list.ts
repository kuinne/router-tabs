import { ref, computed, reactive, watchEffect, onUnmounted, nextTick, unref, ComputedRef, Ref } from 'vue'
import { message } from 'ant-design-vue'
import { useRoute, RouteLocationNormalized, NavigationGuardNext } from 'vue-router'
import { remove } from 'lodash-es'
import router from '@/router'
import emitter from '@/event-bus'
import {
  getRoute,
  getRouteComponentName,
  getTabName,
  runBeforeTabClose,
  setCacheTabs,
  getCacheTabs,
  cleanTabGuard,
  TAB_MAX_LENGTH,
  DEFAULT_HOME_PATH,
  NOT_ADD_TAB_PATH,
  TAB_OPEN_END,
  TAB_CLOSE_END,
  CLOSE_ALL_TAB,
  TAB_CLOSE_ALL_END,
  setCloseTabUtil,
  Close,
  CloseEndStatus
} from '../utils'
import { titleMap, clearCustomTitle } from '../utils/tab-title-store'
import tabDropdownInit, { TabDropdownParams } from './tab-dropdown'
import tabScrollInit, { TabScrollParams } from './tab-scroll'
import tabDragInit, { TabDragParams } from './tab-drag'
import tabContextMenuInit, { TabContextMenuParams } from './tab-context-menu'

export interface Tab {
  name: ComputedRef<string> | string
  path: string
  fullPath: string
  fixed?: boolean
}

export interface TabListParams extends TabScrollParams, Pick<TabDragParams, 'dragRef' | 'dragStart' | 'dragEnd'>, TabContextMenuParams {
  notAddTabPath: string[]
  tabs: Tab[]
  tabActive: ComputedRef<string>
  tabChange: (tab: Tab) => void
  tabInsert: (path: string, fullPath: string, index?: number) => void
  close: Close
  closeAll: (eventID?: symbol) => void
  closeOther: () => void
  closeOtherByTab: (tab: Tab) => Promise<any>
  refresh: (tab: Tab) => Promise<void>
  tabRefreshKey: Record<string, number>
  keepAliveExclude: Ref<string[]>
  dropdown: TabDropdownParams
  getTabDisplayName: (tab: Tab) => string
  isTabFixed: (path: string) => boolean
}

function eventBusInit(closeAll: TabListParams['closeAll']) {
  emitter.on(CLOSE_ALL_TAB, (eventID: any) => {
    closeAll(eventID)
  })
}

export default function tabListInit(multi: Ref<boolean>): TabListParams {
  const notAddTabPath = [...NOT_ADD_TAB_PATH]

  // 根据路由 meta._affix 判断是否为固定页签
  const isTabFixed = (path: string): boolean => !!getRoute(path)?.meta?._affix

  // keep-alive exclude 属性，用于清除已关闭页面的缓存
  const keepAliveExclude: Ref<string[]> = ref([])
  const excludeSet: Set<string> = new Set()

  // 用于强制刷新页签组件的 key 映射
  const tabRefreshKey = reactive<Record<string, number>>({})

  const addExclude = (path: string) => {
    const componentName = getRouteComponentName(path)
    if (componentName) {
      excludeSet.add(componentName)
      keepAliveExclude.value = Array.from(excludeSet)
    }
  }

  const delExclude = (componentName: string) => {
    excludeSet.delete(componentName)
    keepAliveExclude.value = Array.from(excludeSet)
  }

  const route = useRoute()
  const tabActive = computed(() => route.path)
  const tabs: Tab[] = reactive([])

  // 收集所有声明了 affix 的路由，构建固定页签（始终排在最前面）
  const affixRoutes = router.getRoutes().filter(r => r.meta?._affix && r.path && !notAddTabPath.includes(r.path))
  const affixTabs: Tab[] = affixRoutes.map(r => ({
    name: getTabName(r.path),
    path: r.path,
    fullPath: r.path,
    fixed: true
  }))

  if (multi.value) {
    // 从 sessionStorage 恢复非固定页签（固定页签始终重新生成，避免状态残留）
    const cachedNonAffix = getCacheTabs().filter(t => !isTabFixed(t.path))
    tabs.push(...affixTabs, ...cachedNonAffix)
  } else {
    tabs.push(...affixTabs)
  }

  const findTabByPath = (path: string): Tab | undefined => tabs.find(tab => tab.path === path)
  const findTabIndexByPath = (path: string): number => tabs.findIndex(tab => tab.path === path)

  const tabInsert = (path: string, fullPath: string, index?: number) => {
    const tab: Tab = {
      name: getTabName(fullPath),
      path,
      fullPath,
      fixed: isTabFixed(path)
    }
    if (typeof index === 'number') {
      tabs.splice(index, 0, tab)
      return
    }
    tabs.push(tab)
  }

  const tabAdd = (path: string, meta: Record<string, any>, fullPath: string) => {
    if (notAddTabPath.includes(path)) return

    tabInsert(path, fullPath)

    emitter.emit(TAB_OPEN_END, path)

    delExclude(meta._componentName)
  }

  const tabUpdate = (tab: Tab, meta: Record<string, any>, fullPath: string) => {
    delExclude(meta._componentName)
    if (tab.fullPath === fullPath) return
    tab.fullPath = fullPath
    tab.name = getTabName(fullPath)
  }

  const tabChange = (tab: Tab) => {
    router.push(tab.fullPath)
  }

  const close: Close = (path, end) => {
    const index = findTabIndexByPath(path)
    const runEnd = (status: CloseEndStatus) => {
      if (typeof end === 'function') end(status)
    }

    if (index === -1) {
      runEnd(1)
      return
    }

    if (isTabFixed(path)) {
      runEnd(1)
      return
    }

    const guardRunEnd = async () => {
      if (multi.value && tabActive.value === path) {
        const toTab = tabs[index + 1] || tabs[index - 1]
        const toPath = toTab ? toTab.fullPath : DEFAULT_HOME_PATH
        const pushFail = await router.push(toPath)
        if (pushFail) return
      }

      tabs.splice(index, 1)
      clearCustomTitle(path)
      emitter.emit(TAB_CLOSE_END, path)
      addExclude(path)
      runEnd(0)
    }

    runBeforeTabClose(path, guardRunEnd, multi.value)
  }

  setCloseTabUtil(close)

  const closeBatch = (tabList: Tab[], closeTabCallback?: (tab: Tab) => void): Promise<any> =>
    new Promise(resolve => {
      let [tab] = tabList
      if (!tab) {
        resolve(true)
        return
      }

      const next = () => {
        const closeTab = tabList.shift()
        if (closeTab && typeof closeTabCallback === 'function') {
          closeTabCallback(closeTab)
        }
        ;[tab] = tabList
        if (tab) {
          runBeforeTabClose(tab.path, () => {
            emitter.emit(TAB_CLOSE_END, tab.path)
            next()
          })
        } else {
          resolve(true)
        }
      }

      runBeforeTabClose(tab.path, next)
    })

  const closeAll = (eventID?: symbol) => {
    const closableTabs = tabs.filter(tab => !isTabFixed(tab.path))
    const closablePathList = closableTabs.map(({ path }) => path)
    closeBatch([...closableTabs]).then(() => {
      remove(tabs, tab => !isTabFixed(tab.path))
      emitter.emit(TAB_CLOSE_ALL_END, eventID)
      const fixedTab = tabs[0]
      router.push(fixedTab ? fixedTab.fullPath : DEFAULT_HOME_PATH)
      closablePathList.forEach(addExclude)
      closablePathList.forEach(clearCustomTitle)
    })
  }

  const closeOther = () => {
    const currentTab = findTabByPath(tabActive.value) as Tab
    const otherTabList = tabs.filter(tab => !isTabFixed(tab.path))
    if (currentTab) remove(otherTabList, currentTab)

    const otherTabPathList = otherTabList.map(({ path }) => path)

    return closeBatch(otherTabList, tab => {
      remove(tabs, tab)
    }).then(() => {
      otherTabPathList.forEach(addExclude)
      otherTabPathList.forEach(clearCustomTitle)
    })
  }

  const closeOtherByTab = (targetTab: Tab) => {
    const otherTabList = tabs.filter(t => t !== targetTab && !isTabFixed(t.path))
    const otherTabPathList = otherTabList.map(({ path }) => path)

    return closeBatch([...otherTabList], closedTab => {
      remove(tabs, closedTab)
    }).then(() => {
      otherTabPathList.forEach(addExclude)
      otherTabPathList.forEach(clearCustomTitle)
      if (tabActive.value !== targetTab.path) {
        router.push(targetTab.fullPath)
      }
    })
  }

  const refresh = async (tab: Tab) => {
    if (tabActive.value !== tab.path) {
      await router.push(tab.fullPath)
    }

    const componentName = getRouteComponentName(tab.path)
    if (componentName) {
      excludeSet.add(componentName)
      keepAliveExclude.value = Array.from(excludeSet)
    }

    tabRefreshKey[tab.path] = (tabRefreshKey[tab.path] || 0) + 1

    await nextTick()

    if (componentName) {
      excludeSet.delete(componentName)
      keepAliveExclude.value = Array.from(excludeSet)
    }
  }

  const tabReplace = (to: RouteLocationNormalized, toNext: (p?: any) => void) => {
    const [prevTab] = tabs
    if (!prevTab) {
      tabAdd(to.path, to.meta as any, to.fullPath)
      toNext()
      return
    }
    close(prevTab.path, () => {
      tabAdd(to.path, to.meta as any, to.fullPath)
      toNext()
    })
  }

  const routeWatch = (to: RouteLocationNormalized, next?: NavigationGuardNext) => {
    const toNext = (params?: any) => {
      if (typeof next === 'function') {
        next(params)
      } else if (params === false) {
        addExclude(to.path)
        router.push(DEFAULT_HOME_PATH)
      }
    }

    if (notAddTabPath.includes(to.path)) {
      toNext()
      return
    }

    if (!multi.value) {
      tabReplace(to, toNext)
      return
    }

    const { path, fullPath, meta } = to
    const tab = findTabByPath(path)

    if (!tab) {
      if (tabs.length >= TAB_MAX_LENGTH) {
        message.warning(`最多只能同时打开 ${TAB_MAX_LENGTH} 个标签页`)
        toNext(false)
      } else {
        tabAdd(path, meta as any, fullPath)
        toNext()
      }
      return
    }

    tabUpdate(tab, meta as any, fullPath)
    toNext()
  }

  const stopRouterBeforeEach = router.beforeEach((to, _from, next) => {
    routeWatch(to, next)
  })

  // 初次进入时，手动触发一次路由处理（添加当前页签）
  routeWatch(route as any)

  watchEffect(() => {
    setCacheTabs(tabs)
  })

  onUnmounted(() => {
    setCacheTabs([])
    cleanTabGuard()
    stopRouterBeforeEach()
  })

  // 动态获取 tab 的显示名：优先取 titleMap 中的自定义标题，否则回退到菜单名
  const getTabDisplayName = (tab: Tab): string => titleMap[tab.path] || unref(tab.name)

  const dropdown = tabDropdownInit({ tabs, tabChange, close, isTabFixed })
  const drag = tabDragInit()
  const scroll = tabScrollInit(multi, tabActive, drag)
  const contextMenu = tabContextMenuInit({ close, closeOtherByTab, refresh, isTabFixed })

  eventBusInit(closeAll)

  return {
    notAddTabPath,
    tabs,
    tabActive,
    tabChange,
    tabInsert,
    close,
    closeAll,
    closeOther,
    closeOtherByTab,
    refresh,
    tabRefreshKey,
    keepAliveExclude,
    getTabDisplayName,
    isTabFixed,
    dropdown,
    ...contextMenu,
    ...drag,
    ...scroll
  }
}
