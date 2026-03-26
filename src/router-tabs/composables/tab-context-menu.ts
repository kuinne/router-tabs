import { reactive, computed } from 'vue'
import type { Tab } from './tab-list'

export interface ContextMenuState {
  visible: boolean
  x: number
  y: number
  tab: Tab | null
}

export interface TabContextMenuParams {
  contextMenu: ContextMenuState
  openContextMenu: (event: MouseEvent, tab: Tab) => void
  hideContextMenu: () => void
  handleContextRefresh: () => void
  handleContextClose: () => void
  handleContextCloseOther: () => void
  isContextTabFixed: boolean
}

interface TabContextMenuInitParams {
  close: (path: string) => void
  closeOtherByTab: (tab: Tab) => void
  refresh: (tab: Tab) => Promise<void>
  isTabFixed: (path: string) => boolean
}

const tabContextMenuInit = ({
  close,
  closeOtherByTab,
  refresh,
  isTabFixed
}: TabContextMenuInitParams): TabContextMenuParams => {
  const contextMenu = reactive<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    tab: null
  })

  const openContextMenu = (event: MouseEvent, tab: Tab) => {
    contextMenu.visible = true
    contextMenu.x = event.clientX
    contextMenu.y = event.clientY
    contextMenu.tab = tab
  }

  const hideContextMenu = () => {
    contextMenu.visible = false
  }

  const handleContextRefresh = () => {
    if (contextMenu.tab) refresh(contextMenu.tab)
    hideContextMenu()
  }

  const handleContextClose = () => {
    if (contextMenu.tab && !isTabFixed(contextMenu.tab.path)) close(contextMenu.tab.path)
    hideContextMenu()
  }

  const handleContextCloseOther = () => {
    if (contextMenu.tab) closeOtherByTab(contextMenu.tab)
    hideContextMenu()
  }

  const isContextTabFixed = computed(() => !!(contextMenu.tab && isTabFixed(contextMenu.tab.path)))

  return {
    contextMenu,
    openContextMenu,
    hideContextMenu,
    handleContextRefresh,
    handleContextClose,
    handleContextCloseOther,
    isContextTabFixed: isContextTabFixed as unknown as boolean
  }
}

export default tabContextMenuInit
