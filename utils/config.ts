// 最大页签数量
import { NO_AUTH_LIST } from '../../../../../router/utils/config'

// 最多可打开 tab 数量
export const TAB_MAX_LENGTH = 20

/*
* 最多可缓存 页面 数量
*
* 在 TAB_MAX_LENGTH 基础上加 1【使 首页 缓存 不占用 tab 数量】
*
* 避免 打开最多tab 时，跳转 首页，最久未激活的 tab 缓存被清除
* */
export const CACHE_MAX_LENGTH = TAB_MAX_LENGTH + 1

// 默认首页路径 - 首页不添加页签
export const DEFAULT_HOME_PATH = '/'

// 无需添加 tab 的 path
export const NOT_ADD_TAB_PATH = [
  DEFAULT_HOME_PATH,
  ...NO_AUTH_LIST
]

// 默认 tab name
export const DEFAULT_TAB_NAME = 'Not Found'

/*
* tab 相关 eventBus key
* */
export const TAB_OPEN_END = 'tabOpen' // tab 添加完成
export const TAB_CLOSE_END = 'tabClose' // tab 关闭完成
export const TAB_CLOSE_ALL_END = 'tabCloseAllEnd' // 全部tab关闭完成
export const CLOSE_ALL_TAB = 'closeAllTab' // 主动触发 关闭全部tab
