import { Ref, onMounted, onUnmounted, ref } from 'vue'

export interface FullScreenParams {
  isFullScreen: Ref<boolean>
  toggleFullScreen: () => void
}

export default function fullScreen(): FullScreenParams {
  const getFullScreen = (): boolean =>
    document.fullscreenElement !== null || (document as any).fullscreen

  const isFullScreen = ref(getFullScreen())

  const toggleFullScreen = () => {
    if (getFullScreen()) {
      document.exitFullscreen()
    } else {
      document.documentElement.requestFullscreen()
    }
  }

  const f11Event = (event: KeyboardEvent) => {
    const { key, code, keyCode, which } = event
    const isF11 = (key || code) === 'F11' || (keyCode || which) === 122
    if (isF11) {
      event.preventDefault()
      toggleFullScreen()
    }
  }

  const fullScreenChange = () => {
    isFullScreen.value = getFullScreen()
    document.body.classList.toggle('is-full-screen')
  }

  onMounted(() => {
    document.addEventListener('keydown', f11Event)
    document.addEventListener('fullscreenchange', fullScreenChange)
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', f11Event)
    document.removeEventListener('fullscreenchange', fullScreenChange)
  })

  return { isFullScreen, toggleFullScreen }
}
