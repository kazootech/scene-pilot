/**
 * ScenePilot Overlay Spec (v0)
 *
 * Design goals:
 * - AI generates a constrained JSON spec.
 * - Runtime renders with a curated primitive set.
 * - Coordinates are normalized to the media frame (0..1) unless noted.
 */

export type ScenePilotVersion = "0.1.0";

export interface OverlaySpec {
  version: ScenePilotVersion;
  /** Optional identifier for tracing/debugging. */
  id?: string;
  /** When this spec was generated (ISO-8601). */
  generatedAt?: string;
  /** Info about the underlying media the overlays target. */
  media: MediaInfo;
  /** Overlay elements to render. */
  overlays: OverlayElement[];
  /** Optional global UI hints (safe, presentational). */
  ui?: UiHints;
}

export interface MediaInfo {
  width: number;
  height: number;
  /** Duration in milliseconds (for video). */
  durationMs?: number;
  /** Optional media url or asset key. Runtime may ignore. */
  src?: string;
}

export interface UiHints {
  /** Default density for label/callout placement. */
  density?: "low" | "medium" | "high";
  /** Optional theme hint. */
  theme?: "light" | "dark" | "auto";
}

export type OverlayElement =
  | LabelOverlay
  | CalloutOverlay
  | PanelOverlay
  | ArrowOverlay
  | ChipOverlay;

export type OverlayKind = OverlayElement["kind"];

export type NormalizedPoint = { x: number; y: number };

export type Anchor =
  | { type: "point"; point: NormalizedPoint }
  | { type: "bbox"; bbox: NormalizedBbox }
  | { type: "polygon"; polygon: NormalizedPoint[] };

export type NormalizedBbox = {
  /** left */
  x: number;
  /** top */
  y: number;
  /** width */
  w: number;
  /** height */
  h: number;
};

export interface Temporal {
  /** Inclusive start time in ms. */
  tStartMs?: number;
  /** Exclusive end time in ms. */
  tEndMs?: number;
}

export interface Trackable {
  /** Optional track id to link across frames. */
  trackId?: string;
}

export interface BaseOverlay extends Temporal, Trackable {
  id: string;
  kind: string;
  anchor: Anchor;
  /** Optional z-order; higher renders on top. */
  z?: number;
  /** Optional style hints. Renderer may ignore unsupported fields. */
  style?: {
    color?: string;
    backgroundColor?: string;
    opacity?: number;
  };
  /** Optional interaction actions. */
  actions?: OverlayAction[];
}

export interface LabelOverlay extends BaseOverlay {
  kind: "label";
  text: string;
}

export interface CalloutOverlay extends BaseOverlay {
  kind: "callout";
  title?: string;
  text: string;
  /** Optional placement hint relative to the anchor. */
  placement?: "auto" | "top" | "right" | "bottom" | "left";
}

export interface PanelOverlay extends BaseOverlay {
  kind: "panel";
  title?: string;
  markdown: string;
  /** If set, panel is anchored but also allowed to dock. */
  dock?: "left" | "right" | "bottom";
}

export interface ArrowOverlay extends BaseOverlay {
  kind: "arrow";
  from: NormalizedPoint;
  to: NormalizedPoint;
  text?: string;
}

export interface ChipOverlay extends BaseOverlay {
  kind: "chip";
  text: string;
}

export type OverlayAction =
  | { type: "explain"; prompt?: string }
  | { type: "zoom"; target?: "anchor" | "media"; factor?: number }
  | { type: "toggle"; overlayId: string; value?: boolean }
  | { type: "openUrl"; url: string }
  | { type: "custom"; name: string; payload?: Record<string, unknown> };
