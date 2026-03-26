import { ref, reactive, Ref, UnwrapNestedRefs } from 'vue'
import type { Tab } from './tab-list'

export type TabDropdownParams = UnwrapNestedRefs<{
  visible: Ref<boolean>
  open: (tab: Tab) => void
  close: (tab: Tab) => void
}>

interface TabDropdownInitParams {
  tabs: Tab[]
  tabChange: (tab: Tab) => void
  close: (path: string) => void
  isTabFixed: (path: string) => boolean
}

const tabDropdownInit = ({ tabs, tabChange, close: tabClose, isTabFixed }: TabDropdownInitParams): TabDropdownParams => {
  const visible = ref(false)

  const open = (tab: Tab) => {
    tabChange(tab)
    visible.value = false
  }

  const close = (tab: Tab) => {
    if (isTabFixed(tab.path)) return
    const index = tabs.findIndex(item => item === tab)
    if (index === tabs.length - 1) {
      visible.value = false
    }
    tabClose(tab.path)
  }

  // 必须用 reactive 包裹，否则 a-dropdown 的 open prop 绑定会报错
  return reactive({ visible, open, close })
}

export default tabDropdownInit
