// 最多可打开 tab 数量
export const TAB_MAX_LENGTH = 20

// 最多可缓存页面数量（比 tab 多 1，使首页缓存不占 tab 额度）
export const CACHE_MAX_LENGTH = TAB_MAX_LENGTH + 1

// 默认首页路径（不添加页签）
export const DEFAULT_HOME_PATH = '/'

// 无需添加 tab 的 path 列表
export const NOT_ADD_TAB_PATH: string[] = [DEFAULT_HOME_PATH]

// 默认 tab 名称（找不到菜单时使用）
export const DEFAULT_TAB_NAME = 'Not Found'

// EventBus 事件名称
export const TAB_OPEN_END = 'tabOpen'         // tab 添加完成
export const TAB_CLOSE_END = 'tabClose'       // tab 关闭完成
export const TAB_CLOSE_ALL_END = 'tabCloseAllEnd' // 全部 tab 关闭完成
export const CLOSE_ALL_TAB = 'closeAllTab'    // 主动触发关闭全部 tab
