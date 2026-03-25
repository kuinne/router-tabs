import { ref, Ref, DefineComponent } from 'vue'
import { throttle } from 'lodash-es'
import { TabScrollParams } from './tab-scroll'

export interface TabDragParams {
  dragRef: Ref<DefineComponent>
  dragStart: () => void
  dragEnd: () => void
  receiveTabScrollParams: (params: TabScrollParams) => void
}

const THROTTLE_WAIT = 300

export default function tabDragInit(): TabDragParams {
  const dragRef = ref()
  let tabScroll: TabScrollParams

  const offset = 50
  let xMin: number
  let yMin: number
  let mousePrevX: number

  const dragoverEvent = throttle((event: DragEvent) => {
    const rect = tabScroll.tabWrapRef.value.getBoundingClientRect()
    xMin = rect.left + offset
    yMin = rect.right - offset

    if (mousePrevX > xMin && event.x < xMin && !tabScroll.prevDisabled.value) {
      tabScroll.prevScroll()
    } else if (mousePrevX < yMin && event.x > yMin && !tabScroll.nextDisabled.value) {
      tabScroll.nextScroll()
    }

    mousePrevX = event.x
  }, THROTTLE_WAIT)

  const dragStart = () => {
    document.addEventListener('dragover', dragoverEvent, { capture: true })
  }

  const dragEnd = () => {
    document.removeEventListener('dragover', dragoverEvent, { capture: true })
  }

  const receiveTabScrollParams = (params: TabScrollParams) => {
    tabScroll = params
  }

  return {
    dragRef,
    dragStart,
    dragEnd,
    receiveTabScrollParams
  }
}
