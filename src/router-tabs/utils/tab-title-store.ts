import { reactive } from 'vue'

const TITLE_CACHE_KEY = 'router-tabs-custom-titles'

// 全局响应式自定义标题 Map，key 为 path（不含 query）
export const titleMap = reactive<Record<string, string>>({})

function persist() {
  sessionStorage.setItem(TITLE_CACHE_KEY, JSON.stringify(titleMap))
}

// 初始化时从 sessionStorage 恢复
try {
  const saved = JSON.parse(sessionStorage.getItem(TITLE_CACHE_KEY) || '{}')
  if (saved && typeof saved === 'object') {
    Object.assign(titleMap, saved)
  }
} catch {}

export function setCustomTitle(path: string, title: string) {
  titleMap[path] = title
  persist()
}

export function clearCustomTitle(path: string) {
  delete titleMap[path]
  persist()
}
