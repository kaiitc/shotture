/** Background preset for canvas */
export interface Background {
  id: string
  style: string
}

/** Frame type for screenshot */
export type FrameType = 'none' | 'macos' | 'browser' | 'shadow'

/** Frame option for UI */
export interface FrameOption {
  id: FrameType
  label: string
}

/** Editor state */
export interface EditorState {
  image: string | null
  background: Background
  frame: FrameType
  padding: number
  radius: number
}
