export interface HeroLayerParallaxParams {
  zIndex: number;
  scrollFactor: number;
  mouseMaxPx: number;
  tiltFactor: number;
}

export const HERO_PARALLAX_CONFIG = {
  lerpFactor: 0.07,
  maxTiltDeg: 2.5,
  mobileScrollMultiplier: 0.45,
  layers: {
    bg: { zIndex: 10, scrollFactor: 0.08, mouseMaxPx: 6, tiltFactor: 0.45 },
    midBack: { zIndex: 20, scrollFactor: 0.18, mouseMaxPx: 12, tiltFactor: 0.65 },
    midFront: { zIndex: 30, scrollFactor: 0.32, mouseMaxPx: 20, tiltFactor: 0.85 },
    text: { zIndex: 50, scrollFactor: 0.12, mouseMaxPx: 14, tiltFactor: 0.5 },
    fg: { zIndex: 40, scrollFactor: 0.48, mouseMaxPx: 30, tiltFactor: 1.0 },
  } satisfies Record<string, HeroLayerParallaxParams>,
} as const;

export const IDENTITY_TRANSFORM =
  'translate3d(0px, 0px, 0) rotateX(0deg) rotateY(0deg)';

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export interface ComputeLayerTransformInput {
  scrollY: number;
  heroHeight: number;
  mouseX: number;
  mouseY: number;
  scrollFactor: number;
  mouseMaxPx: number;
  tiltFactor: number;
  maxTiltDeg?: number;
  isFinePointer: boolean;
  prefersReducedMotion: boolean;
  mobileScrollMultiplier?: number;
}

export function computeLayerTransform({
  scrollY,
  heroHeight,
  mouseX,
  mouseY,
  scrollFactor,
  mouseMaxPx,
  tiltFactor,
  maxTiltDeg = HERO_PARALLAX_CONFIG.maxTiltDeg,
  isFinePointer,
  prefersReducedMotion,
  mobileScrollMultiplier = HERO_PARALLAX_CONFIG.mobileScrollMultiplier,
}: ComputeLayerTransformInput): string {
  if (prefersReducedMotion) {
    return IDENTITY_TRANSFORM;
  }

  const safeHeight = Math.max(heroHeight, 600);
  const scrollProgress = clamp(scrollY / safeHeight, 0, 1);
  const maxScrollTravelPx = Math.min(safeHeight * 0.18, 180);
  const scrollShift = scrollProgress * maxScrollTravelPx * scrollFactor;

  if (!isFinePointer) {
    const ty = -(scrollShift * mobileScrollMultiplier);
    return `translate3d(0.00px, ${ty.toFixed(2)}px, 0) rotateX(0.00deg) rotateY(0.00deg)`;
  }

  const nx = clamp(mouseX, -1, 1);
  const ny = clamp(mouseY, -1, 1);
  const tx = nx * mouseMaxPx;
  const ty = ny * mouseMaxPx - scrollShift;
  const rx = -ny * maxTiltDeg * tiltFactor;
  const ry = nx * maxTiltDeg * tiltFactor;

  return `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
}
