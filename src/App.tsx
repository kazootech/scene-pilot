import { useMemo, useState } from 'react'
import { OverlayLayer } from './OverlayLayer'
import specJson from '../spec/examples/coffee-shop.json'
import type { OverlaySpec } from '../spec/types'

const MEDIA_WIDTH = 960
const MEDIA_HEIGHT = 540

const App = () => {
  const [lastAction, setLastAction] = useState<string>('')
  const spec = useMemo(() => specJson as OverlaySpec, [])

  return (
    <div className="app">
      <header>
        <h1>Scene Pilot</h1>
        <p>AI-directed overlay renderer (spec-driven UI).</p>
      </header>

      <div className="stage" style={{ width: MEDIA_WIDTH, height: MEDIA_HEIGHT }}>
        <img
          className="media-frame"
          src="/sample-frame.svg"
          alt="Sample scene placeholder"
        />
        <OverlayLayer
          items={spec.overlays}
          width={MEDIA_WIDTH}
          height={MEDIA_HEIGHT}
          onAction={(item, actionType) =>
            setLastAction(`${item.id} → ${actionType}`)
          }
        />
      </div>

      <div className="panel">
        <h2>Overlay Spec</h2>
        <pre>{JSON.stringify(spec, null, 2)}</pre>
      </div>

      <div className="panel">
        <h2>Last Action</h2>
        <div className="action-chip">{lastAction || 'Click an overlay'}</div>
      </div>
    </div>
  )
}

export default App
