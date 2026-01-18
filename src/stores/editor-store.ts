import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Background, FrameType } from '@/types/editor-types'
import { BACKGROUNDS, DEFAULT_PADDING, DEFAULT_RADIUS } from '@/utils/editor-constants'

export const useEditorStore = defineStore('editor', () => {
  // State
  const image = ref<string | null>(null)
  const background = ref<Background>(BACKGROUNDS[0])
  const frame = ref<FrameType>('macos')
  const padding = ref(DEFAULT_PADDING)
  const radius = ref(DEFAULT_RADIUS)

  // Actions
  function setImage(src: string | null) {
    image.value = src
  }

  function setBackground(bg: Background) {
    background.value = bg
  }

  function setFrame(f: FrameType) {
    frame.value = f
  }

  function setPadding(p: number) {
    padding.value = p
  }

  function setRadius(r: number) {
    radius.value = r
  }

  function reset() {
    image.value = null
  }

  return {
    image,
    background,
    frame,
    padding,
    radius,
    setImage,
    setBackground,
    setFrame,
    setPadding,
    setRadius,
    reset,
  }
})
