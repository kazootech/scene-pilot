import type { OverlayItem } from './types'

export type OverlayLayerProps = {
  items: OverlayItem[]
  width: number
  height: number
  onAction?: (item: OverlayItem, actionType: string) => void
}

const anchorToStyle = (item: OverlayItem) => {
  const a = item.anchor
  if (a.kind === 'bbox') {
    return {
      left: `${a.x * 100}%`,
      top: `${a.y * 100}%`,
      width: `${a.w * 100}%`,
      height: `${a.h * 100}%`,
    }
  }
  if (a.kind === 'point') {
    return {
      left: `${a.x * 100}%`,
      top: `${a.y * 100}%`,
      width: '0px',
      height: '0px',
    }
  }
  return {
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
  }
}

export const OverlayLayer = ({ items, width, height, onAction }: OverlayLayerProps) => {
  return (
    <div className="overlay-layer" style={{ width, height }}>
      {items.map((item) => {
        const style = anchorToStyle(item)
        const handleClick = () => {
          const action = item.onClick?.[0]
          if (action && onAction) {
            onAction(item, action.type)
          }
        }

        if (item.type === 'label') {
          return (
            <div key={item.id} className="overlay-box" style={style} onClick={handleClick}>
              <div className="overlay-label">{item.text}</div>
            </div>
          )
        }

        if (item.type === 'callout') {
          return (
            <div key={item.id} className="overlay-callout" style={style} onClick={handleClick}>
              <div className="overlay-callout-dot" />
              <div className="overlay-callout-card">
                <div className="overlay-callout-title">{item.title}</div>
                <div className="overlay-callout-body">{item.description}</div>
              </div>
            </div>
          )
        }

        if (item.type === 'panel') {
          return (
            <div key={item.id} className="overlay-panel" style={style} onClick={handleClick}>
              <div className="overlay-panel-title">{item.title}</div>
              <div className="overlay-panel-body">{item.description}</div>
            </div>
          )
        }

        return null
      })}
    </div>
  )
}
