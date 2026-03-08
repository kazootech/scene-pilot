import type { OverlaySpec } from './types'

export const sampleSpec: OverlaySpec = {
  version: '0.0.1',
  media: {
    w: 1280,
    h: 720,
    durationMs: 12000,
  },
  overlays: [
    {
      id: 'barista',
      type: 'label',
      text: 'Barista',
      anchor: {
        kind: 'bbox',
        x: 0.12,
        y: 0.28,
        w: 0.18,
        h: 0.35,
      },
      onClick: [{ type: 'explain', payload: { target: 'barista' } }],
    },
    {
      id: 'coffee-cups',
      type: 'callout',
      title: 'Fresh pour-over',
      description: 'New order just landed — 2 cups.',
      anchor: {
        kind: 'point',
        x: 0.62,
        y: 0.58,
      },
      onClick: [{ type: 'toggle', payload: { id: 'order-panel' } }],
    },
    {
      id: 'order-panel',
      type: 'panel',
      title: 'Order details',
      description: 'Table 4 · Almond milk · Extra shot',
      anchor: {
        kind: 'bbox',
        x: 0.66,
        y: 0.08,
        w: 0.3,
        h: 0.24,
      },
      onClick: [{ type: 'custom', payload: { action: 'open-order' } }],
    },
  ],
}
