import type { OverlayElement } from '../spec/types'

export type OverlayLayerProps = {
  items: OverlayElement[]
  width: number
  height: number
  onAction?: (item: OverlayElement, actionType: string) => void
}

const anchorToStyle = (item: OverlayElement) => {
  const a = item.anchor
  if (a.type === 'bbox') {
    return {
      left: `${a.bbox.x * 100}%`,
      top: `${a.bbox.y * 100}%`,
      width: `${a.bbox.w * 100}%`,
      height: `${a.bbox.h * 100}%`,
    }
  }
  if (a.type === 'point') {
    return {
      left: `${a.point.x * 100}%`,
      top: `${a.point.y * 100}%`,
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
          const action = item.actions?.[0]
          if (action && onAction) {
            onAction(item, action.type)
          }
        }

        if (item.kind === 'label') {
          return (
            <div key={item.id} className="overlay-box" style={style} onClick={handleClick}>
              <div className="overlay-label">{item.text}</div>
            </div>
          )
        }

        if (item.kind === 'callout') {
          return (
            <div key={item.id} className="overlay-callout" style={style} onClick={handleClick}>
              <div className="overlay-callout-dot" />
              <div className="overlay-callout-card">
                <div className="overlay-callout-title">{item.title}</div>
                <div className="overlay-callout-body">{item.text}</div>
              </div>
            </div>
          )
        }

        if (item.kind === 'panel') {
          return (
            <div key={item.id} className="overlay-panel" style={style} onClick={handleClick}>
              <div className="overlay-panel-title">{item.title}</div>
              <div className="overlay-panel-body">{item.markdown}</div>
            </div>
          )
        }

        return null
      })}
    </div>
  )
}
