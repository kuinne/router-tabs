import { ref, Ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import emitter from '@/event-bus'
import { getIframeMenus } from '@/menu-data'
import { TAB_CLOSE_END } from '../utils/config'

interface IframeView {
  path: string
  src: string
}

export interface IframeViewParams {
  openedIframeViews: Ref<IframeView[]>
}

export default function iframeViewInit(): IframeViewParams {
  const route = useRoute()

  // 从菜单数据中读取所有 iframe 页面配置
  const iframeMaps: Record<string, string> = {}
  getIframeMenus().forEach(item => {
    if (item.path && item.url) {
      iframeMaps[item.path] = item.url
    }
  })

  const openedIframeViews: Ref<IframeView[]> = ref([])

  const addIframeView = (path: string) => {
    if (path in iframeMaps && !openedIframeViews.value.some(v => v.path === path)) {
      openedIframeViews.value.push({ path, src: iframeMaps[path] })
    }
  }

  const removeIframeView = (path: string) => {
    if (path in iframeMaps) {
      const index = openedIframeViews.value.findIndex(v => v.path === path)
      if (index !== -1) {
        openedIframeViews.value.splice(index, 1)
      }
    }
  }

  addIframeView(route.path)

  watch(() => route.path, (path) => {
    setTimeout(() => addIframeView(path))
  })

  // 关闭 tab 时移除对应 iframe 缓存
  emitter.on(TAB_CLOSE_END, (path: any) => {
    setTimeout(() => removeIframeView(path))
  })

  return { openedIframeViews }
}
