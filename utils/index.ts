/* eslint-disable import/no-cycle */
import nodePath from 'path'
import { computed, toRef, ComputedRef } from 'vue'
import { RouteRecordNormalized, Router } from 'vue-router'
import { get } from 'lodash-es'
import { getMenuByPath } from '../../../../../store'
import router, { NOT_FOUND_KEY } from '../../../../../router'
import { DEFAULT_TAB_NAME } from './config'
import { IS_STANDALONE_RUN, SUB_APP_BASE_URL } from '../../../../../utils/sub-app'
import { MenuItem } from '../../../../../../typings/menu'

/*
* 获取 tab 对应的菜单
* @params {string} fullPath - 等于 route.fullPath，可能包含 search/hash 参数部分
* */
export type GetTabMenu = (fullPath: string) => MenuItem | null
export const getTabMenu: GetTabMenu = fullPath => {
  if (IS_STANDALONE_RUN) {
    const routeLocation = router.resolve(fullPath)

    /*
    * 当前路由已注册时（路由注册时仅注册当前子应用路由），才需要拼接 BASE_URL
    * 其他 路由 未注册 会 匹配到 404
    * */
    if (routeLocation.name !== NOT_FOUND_KEY) {
      // 如果是子应用独立运行时，需要拼接上 子应用 baseUrl，因为在菜单中 url 包含 子应用 baseUrl
      fullPath = nodePath.join(SUB_APP_BASE_URL, fullPath)
    }
  }

  return getMenuByPath(fullPath)
}

/*
* 获取 tab 名称
* @params {string} fullPath - 等于 route.fullPath，可能包含 search/hash 参数部分
* */
export type GetTabName = (fullPath: string) => ComputedRef<string>
export const getTabName: GetTabName = (fullPath) => {
  const menu = getTabMenu(fullPath)

  return menu
    ? toRef(menu, 'name')
    : computed(() => DEFAULT_TAB_NAME)
}

// 根据 path 获取路由记录
export function getRoute(path: string, subAppRouter?: Router): RouteRecordNormalized | undefined {
  const routerInstance = subAppRouter || router

  // 此方法速度 优于 router.resolve()，约 2 - 10 倍
  return routerInstance.getRoutes().find(item => item.path === path)
}

/*
* 根据 path 获取 路由匹配组件名
*
* 仅获取已注册路由，忽略子应用路由
* */
export function getRouteComponentName(path: string, subAppRouter?: Router): string {
  return get(getRoute(path, subAppRouter), 'meta._componentName', '')
}

export * from './config'
export * from './tab-guard'
export * from './tab-local-cache'
export * from './tab-close'
