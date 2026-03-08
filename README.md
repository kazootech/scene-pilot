# Scene Pilot

Spec-driven UI overlay demo (React + Vite).

## Quickstart

```bash
npm install
npm run dev
```

Open http://localhost:5173

## What’s here

- `src/OverlayLayer.tsx` — renders overlays from a single `OverlaySpec` JSON blob
- `src/types.ts` — local types (mirrors overlay spec v0; will be replaced by `/spec`)
- `src/sampleSpec.ts` — sample overlay JSON
- `src/App.tsx` — demo shell

## Next steps

- Swap placeholder media with a CC-licensed clip
- Load `OverlaySpec` from `/spec/examples/*.json`
- Wire click actions to a stub side panel

## Overlay Spec (v0)

- Types: `spec/types.ts`
- JSON Schema: `spec/overlay.schema.json`
- Examples: `spec/examples/`

The intent is: an AI generates the JSON spec, and the runtime renders it using a safe, curated primitive set.
