import type { Background, FrameOption } from '@/types/editor-types'

export const BACKGROUNDS: Background[] = [
  { id: 'gradient1', style: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 'gradient2', style: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { id: 'gradient3', style: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: 'gradient4', style: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { id: 'gradient5', style: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: 'gradient6', style: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
  { id: 'solid1', style: '#1a1a2e' },
  { id: 'solid2', style: '#0f0f23' },
  { id: 'mesh1', style: 'radial-gradient(at 40% 20%, #1a1a2e 0px, transparent 50%), radial-gradient(at 80% 0%, #764ba2 0px, transparent 50%), radial-gradient(at 0% 50%, #667eea 0px, transparent 50%), radial-gradient(at 80% 50%, #f093fb 0px, transparent 50%), radial-gradient(at 0% 100%, #4facfe 0px, transparent 50%), #0f0f23' },
]

export const FRAMES: FrameOption[] = [
  { id: 'none', label: 'None' },
  { id: 'macos', label: 'macOS' },
  { id: 'browser', label: 'Browser' },
  { id: 'shadow', label: 'Shadow Only' },
]

export const DEFAULT_PADDING = 64
export const DEFAULT_RADIUS = 12
