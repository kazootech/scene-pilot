# Scene Pilot

Spec-driven UI overlay demo (React + Vite).

## Quickstart

```bash
npm install
npm run dev
```

Open http://localhost:5173

## What’s here

- `spec/overlay.schema.json` — overlay JSON schema (v0)
- `spec/types.ts` — TypeScript types for the overlay spec
- `spec/examples/coffee-shop.json` — sample overlay spec
- `src/OverlayLayer.tsx` — renders overlays from a single `OverlaySpec` JSON blob
- `src/App.tsx` — demo shell (loads sample spec + placeholder frame)

## Spec location

The renderer loads overlays from `spec/examples/coffee-shop.json`. Update that file (or add new examples) to change what renders.

## Next steps

- Swap placeholder media with a CC-licensed clip
- Wire click actions to a stub side panel

## Overlay Spec (v0)

- Types: `spec/types.ts`
- JSON Schema: `spec/overlay.schema.json`
- Examples: `spec/examples/`

The intent is: an AI generates the JSON spec, and the runtime renders it using a safe, curated primitive set.
