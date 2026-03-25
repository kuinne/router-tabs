import { ref, computed, onBeforeUnmount, Ref, watch, nextTick, ComputedRef, WatchStopHandle } from 'vue'
import { throttle } from 'lodash-es'
import { NOT_ADD_TAB_PATH } from '../utils'
import { TabDragParams } from './tab-drag'

export interface TabScrollParams {
  tabWrapRef: Ref<HTMLElement>
  prevDisabled: Ref<boolean>
  nextDisabled: Ref<boolean>
  prevScroll: () => void
  nextScroll: () => void
}

type TabScrollInit = (multi: Ref<boolean>, tabActive: ComputedRef<string>, drag: TabDragParams) => TabScrollParams

const THROTTLE_WAIT = 50
const { ResizeObserver } = window

const tabScrollInit: TabScrollInit = (multi, tabActive, drag) => {
  const tabWrapRef = ref() as Ref<HTMLElement>
  const tabScrollElement = computed(() => drag.dragRef.value?.$el)
  let translateX = 0

  const prevDisabled = ref(true)
  const nextDisabled = ref(true)

  const updateDisabledStatus = () => {
    if (!tabWrapRef.value) return
    const { scrollWidth, clientWidth } = tabWrapRef.value
    prevDisabled.value = translateX === 0
    nextDisabled.value = translateX >= scrollWidth - clientWidth
  }

  const updateStyle = (offset: number, updateDisabled = true) => {
    translateX = offset
    if (tabScrollElement.value) {
      tabScrollElement.value.style.transform = `translateX(-${offset}px)`
    }
    if (updateDisabled) {
      updateDisabledStatus()
    }
  }

  const prevScroll = () => {
    if (!tabWrapRef.value) return
    const { clientWidth } = tabWrapRef.value
    let offset = translateX - clientWidth
    if (offset < 0) offset = 0
    updateStyle(offset)
  }

  const nextScroll = () => {
    if (!tabWrapRef.value) return
    const { scrollWidth, clientWidth } = tabWrapRef.value
    const maxOffset = scrollWidth - clientWidth
    let offset = translateX + clientWidth
    if (offset > maxOffset) offset = maxOffset
    updateStyle(offset)
  }

  const wrapObserverHandle = () => {
    if (!tabWrapRef.value) return
    const { scrollWidth, clientWidth } = tabWrapRef.value
    if (scrollWidth === clientWidth) {
      updateStyle(0)
    } else {
      updateDisabledStatus()
    }
  }
  const wrapObserver = new ResizeObserver(throttle(wrapObserverHandle, THROTTLE_WAIT))

  const scrollObserverHandle = () => {
    if (!tabWrapRef.value) return
    const { scrollWidth, clientWidth } = tabWrapRef.value
    const maxOffset = scrollWidth - clientWidth
    if (translateX > maxOffset) {
      updateStyle(maxOffset)
    } else {
      updateDisabledStatus()
    }
  }
  const scrollObserver = new ResizeObserver(throttle(scrollObserverHandle, THROTTLE_WAIT))

  const observeOpen = () => {
    if (tabWrapRef.value) wrapObserver.observe(tabWrapRef.value)
    if (tabScrollElement.value) scrollObserver.observe(tabScrollElement.value)
  }
  const observeStop = () => {
    wrapObserver.disconnect()
    scrollObserver.disconnect()
  }

  const scrollToActiveTab = () => {
    if (!tabScrollElement.value || !tabWrapRef.value) return
    const activeTabNode = tabScrollElement.value.querySelector('.tab-item.active') as HTMLElement
    if (!activeTabNode) return

    const { offsetLeft, offsetWidth } = activeTabNode
    const { offsetWidth: wrapOffsetWidth } = tabWrapRef.value

    if (offsetLeft < translateX) {
      updateStyle(offsetLeft)
      return
    }
    if (offsetLeft + offsetWidth > translateX + wrapOffsetWidth) {
      const offset = translateX + (offsetLeft + offsetWidth) - (translateX + wrapOffsetWidth)
      updateStyle(offset)
    }
  }

  const watchActiveTab = (): WatchStopHandle => watch(
    tabActive,
    (path) => {
      if (NOT_ADD_TAB_PATH.includes(path)) return
      setTimeout(scrollToActiveTab)
    },
    { immediate: true }
  )
  let watchStop: WatchStopHandle

  const closeWatch = () => {
    if (watchStop) {
      observeStop()
      watchStop()
    }
  }

  const init = () => {
    watch(
      multi,
      (multiEnable) => {
        if (multiEnable) {
          nextTick(observeOpen)
          watchStop = watchActiveTab()
        } else {
          closeWatch()
        }
      },
      { immediate: true }
    )
  }

  const watchTabScrollRef = watch(
    tabScrollElement,
    () => {
      if (tabScrollElement.value) {
        init()
        watchTabScrollRef()
      }
    }
  )

  onBeforeUnmount(closeWatch)

  const params: TabScrollParams = {
    tabWrapRef,
    prevDisabled,
    nextDisabled,
    prevScroll,
    nextScroll
  }

  drag.receiveTabScrollParams(params)

  return params
}

export default tabScrollInit
