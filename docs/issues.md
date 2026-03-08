# Initial Issue List (seed)

Use these to populate GitHub issues when the remote is created.

## Spec / Validation
1. **Add AJV validation + CLI**: validate a spec JSON against `spec/overlay.schema.json`.
2. **Schema docs page**: generate simple docs from JSON schema.
3. **Add more examples**: 3–5 sample spec outputs across different scenes.

## Renderer
4. **Overlay primitive: arrow**: render arrows between points with optional label.
5. **Overlay primitive: chip**: small pill UI anchored to a point/bbox.
6. **Time windowing**: show/hide overlays based on video currentTime.
7. **TrackId debugging**: display trackId + overlay id on hover.

## UX / Demo
8. **Clip selector**: choose from bundled clips.
9. **Action stubs**: implement onClick handlers for explain/toggle/openUrl.
10. **A11y pass**: keyboard focus for overlays + ARIA labels.

## Infra
11. **Prettier + ESLint** (if not already).
12. **CI**: run typecheck + build + schema validation.
