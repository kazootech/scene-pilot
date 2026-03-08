export type OverlayAnchor =
  | {
      kind: 'bbox'
      x: number
      y: number
      w: number
      h: number
    }
  | {
      kind: 'point'
      x: number
      y: number
    }
  | {
      kind: 'polygon'
      points: Array<[number, number]>
    }

export type OverlayAction = {
  type: 'explain' | 'zoom' | 'toggle' | 'openUrl' | 'custom'
  payload?: Record<string, unknown>
}

export type OverlayItem = {
  id: string
  type: 'label' | 'callout' | 'chip' | 'panel' | 'arrow' | 'heatmap'
  anchor: OverlayAnchor
  text?: string
  title?: string
  description?: string
  onClick?: OverlayAction[]
  trackId?: string
  tStartMs?: number
  tEndMs?: number
}

export type OverlaySpec = {
  version: string
  media: {
    w: number
    h: number
    durationMs?: number
  }
  overlays: OverlayItem[]
}
