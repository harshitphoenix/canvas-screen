import type { DrawMode } from '@/store/canvasStore'

// Voice keyword → DrawMode
export const VOICE_MAP: Record<string, DrawMode> = {
  freehand:  'freehand', pencil: 'freehand', pen: 'freehand', free: 'freehand',
  line:      'line',      straight: 'line',
  rectangle: 'rectangle', square: 'rectangle', box: 'rectangle', rect: 'rectangle',
  circle:    'circle',    oval: 'circle', round: 'circle', ellipse: 'circle',
  triangle:  'triangle',  pyramid: 'triangle',
}

export const MODE_LABELS: Record<DrawMode, string> = {
  freehand:  'Freehand',
  line:      'Line',
  rectangle: 'Rectangle',
  circle:    'Circle',
  triangle:  'Triangle',
}

export const ACTION_WORDS = new Set(['draw', 'make', 'create', 'add', 'place', 'put'])

// Shape metadata without icons — icons live in ShapePanel (the only UI consumer)
export const SHAPES: { mode: DrawMode; label: string }[] = [
  { mode: 'freehand',  label: 'Freehand'  },
  { mode: 'line',      label: 'Line'      },
  { mode: 'rectangle', label: 'Rectangle' },
  { mode: 'circle',    label: 'Circle'    },
  { mode: 'triangle',  label: 'Triangle'  },
]
