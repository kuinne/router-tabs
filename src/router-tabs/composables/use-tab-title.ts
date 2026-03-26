import { watch, isRef } from 'vue'
import type { MaybeRef } from 'vue'
import { useRoute } from 'vue-router'
import { setCustomTitle } from '../utils/tab-title-store'

/**
 * 动态设置当前页签标题，在 setup 阶段调用，返回 setTitle 函数。
 *
 * 用法：
 *   const setTitle = useTabTitle()
 *   setTitle('自定义标题')                          // 静态字符串，任意位置可调
 *   setTitle(computed(() => `${name.value} 的详情`)) // 响应式，建议在 setup 中调用
 *
 * 标题持久化到 localStorage，刷新后自动恢复；关闭页签时由框架统一清除。
 */
export function useTabTitle() {
  const route = useRoute()
  // 在 setup 阶段捕获当前 tab 的 path，后续 setTitle 无需再访问组件实例
  const ownPath = route.path

  const update = (newTitle: string) => {
    if (!newTitle) return
    // keep-alive 下切换到其他 tab 后，响应式标题仍可能触发，此处过滤
    if (route.path !== ownPath) return
    setCustomTitle(ownPath, newTitle)
  }

  function setTitle(title: MaybeRef<string>) {
    if (isRef(title)) {
      watch(title, update, { immediate: true })
    } else {
      update(title as string)
    }
  }

  return setTitle
}
