# ScenePilot Roadmap

This repo demonstrates **AI-directed interactive overlays** for video scenes.

## v0 (demo-first)
- [ ] Overlay spec v0 (types + JSON schema + examples)
- [ ] Overlay renderer primitives: label, callout, panel
- [ ] Sample clip flow (local asset) + demo page
- [ ] Click actions (stub): explain / openUrl / toggle
- [ ] Basic time windowing (`tStartMs`/`tEndMs`)

## v1 (useful tooling)
- [ ] Spec validation in CI
- [ ] Editor mode: drag anchors, edit text
- [ ] Track visualization (`trackId`), per-frame overlay interpolation
- [ ] Better layout: collision avoidance, auto callout placement

## v2 (AI in the loop)
- [ ] Reference pipeline script that produces the spec from a clip
- [ ] Prompt templates + evaluation harness (golden clips)

## Gate #3.5 — AI Hookup (image → OverlaySpec)
- [ ] Add backend endpoint (API mode) that accepts an image (or sample frame) and returns a valid `OverlaySpec`
- [ ] Validate JSON against `spec/overlay.schema.json`
- [ ] Demo button: “Generate overlays” (calls endpoint, renders result)
- [ ] Keep secrets out of repo (env var for API key)
- [ ] Pause for Kendall ✅

## Gate #3.5c — Offline model parity (optional)
- [ ] Local model path (llama.cpp / MLX / ONNX) that outputs `OverlaySpec`
- [ ] Document hardware/installation requirements

## Non-goals (for now)
- Real-time 30fps live overlays
- Shipping copyrighted sample film clips
