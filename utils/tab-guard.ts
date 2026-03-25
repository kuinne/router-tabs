/* eslint-disable import/no-cycle */
import { ComponentInternalInstance, getCurrentInstance } from 'vue'
import nodePath from 'path'

import router from '../../../../../router'

export type BeforeTabClose = (
  next: () => void,
  toHere: () => void
) => void

/*
* 使用 组合式 API 调用 守卫
* key: 为调用此函数所在的 组件实例
* value: 用户传递的守卫函数
* */
interface TabGuardRecord {
  tabCloseGuard: BeforeTabClose
  componentInstance: ComponentInternalInstance
}
export type OnBeforeTabClose = (
  tabCloseGuard: BeforeTabClose,
  subAppGetCurrentInstance?: typeof getCurrentInstance
) => void

// tab 关闭守卫 集合
const tabGuardMap: Record<string, TabGuardRecord[]> = {}

// 清空 tab 关闭守卫
export const cleanTabGuard = (): void => {
  Object.keys(tabGuardMap).forEach(key => delete tabGuardMap[key])
}

// 暴露 组合式 API 守卫
export const onBeforeTabClose: OnBeforeTabClose = (tabCloseGuard, subAppGetCurrentInstance) => {
  const componentInstance = subAppGetCurrentInstance ? subAppGetCurrentInstance() : getCurrentInstance()

  if (!componentInstance) return

  /*
  * 记录 守卫函数 和 组件实例
  * 调用 守卫函数 时 将 组件实例 作为上下文(this)传入
  * */
  const tabGuardRecord = {
    tabCloseGuard,
    componentInstance
  }

  /*
  * 使用 location.pathname 获取当前 路径
  *
  * 当子应用内跳转页面时，主应用 router 还未监听到，此时使用主应用 router 获取当前路径错误
  * */
  const tabGuardKey = window.location.pathname

  if (tabGuardMap[tabGuardKey]) {
    tabGuardMap[tabGuardKey].push(tabGuardRecord)
  } else {
    tabGuardMap[tabGuardKey] = [tabGuardRecord]
  }
}

// 调用 守卫
export function runBeforeTabClose(
  path: string,
  next: () => void, // 守卫运行完毕回调
  multiView = false // 多视图是否开启
): void {
  /*
  * 在 onBeforeTabClose 中使用 location.pathname 作为 唯一 key
  *
  * 此处传入的参数 path 不包含 BASE_URL，因此需要拼接上 BASE_URL，使之与 onBeforeTabClose 中 key 一致
  * */
  const tabGuardKey = nodePath.join(process.env.BASE_URL as string, path)

  const guardList = tabGuardMap[tabGuardKey] || []

  const toHere = () => {
    /*
    * 仅 开启多视图 时 需要跳转到当前页
    *
    * 关闭多视图时，仅有一个页面，无需跳转【若跳转会导致 tabReplace 中 toNext 失效】
    * */
    if (multiView) {
      router.push(path)
    }
  }

  // 依次调用 guardList 中 守卫
  const call = () => {
    if (guardList.length === 0) { // 调用完成
      next()

      delete tabGuardMap[tabGuardKey]

      return
    }

    // 从前往后开始调用
    const { tabCloseGuard, componentInstance } = guardList[0] as TabGuardRecord

    tabCloseGuard.call(componentInstance, () => {
      // 在调用 next 之后再从列表中删除，避免 未调用 next 之后 再次关闭页签时 未调用守卫
      guardList.shift()

      call()
    }, toHere)
  }

  call()
}
