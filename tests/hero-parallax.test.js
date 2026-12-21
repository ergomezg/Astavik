import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  HERO_PARALLAX_CONFIG,
  IDENTITY_TRANSFORM,
  clamp,
  computeLayerTransform,
  lerp,
} from '../lib/hero-parallax';
import { DEFAULT_HERO_LAYERS, DEFAULT_HERO_PROPS } from '../data/hero';

describe('HeroHeader parallax math, assets and default props', () => {
  it('stores all 4 hero layer WebP assets physically inside public/images/hero/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    for (const relPath of Object.values(DEFAULT_HERO_LAYERS)) {
      const fullPath = path.join(publicDir, relPath.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing hero layer: ${relPath}`).toBe(true);
    }
  });

  it('exposes the expected default ASTÄVIK HeroHeaderProps contract', () => {
    expect(DEFAULT_HERO_PROPS.eyebrow).toBe('PERFORMANCE LAB // BOGOTÁ');
    expect(DEFAULT_HERO_PROPS.title).toBe('ELITE O');
    expect(DEFAULT_HERO_PROPS.titleHighlight).toBe('NADA.');
    expect(DEFAULT_HERO_PROPS.subtitle).toContain('SIN CONCESIONES');
    expect(DEFAULT_HERO_PROPS.primaryCta).toEqual({
      label: 'DOMINA AHORA',
      href: '/bicicletas',
    });
    expect(DEFAULT_HERO_PROPS.secondaryCta).toEqual({
      label: 'INGRESO A PITS',
      href: '/taller',
    });
    expect(DEFAULT_HERO_PROPS.textLayerZIndex).toBe(50);
  });

  it('lerp converges progressively toward the target and returns smoothly to 0', () => {
    const factor = HERO_PARALLAX_CONFIG.lerpFactor;
    expect(factor).toBeGreaterThanOrEqual(0.06);
    expect(factor).toBeLessThanOrEqual(0.08);

    let value = 0;
    for (let i = 0; i < 60; i += 1) {
      value = lerp(value, 1, factor);
    }
    expect(value).toBeGreaterThan(0.95);
    expect(value).toBeLessThanOrEqual(1);

    for (let i = 0; i < 120; i += 1) {
      value = lerp(value, 0, factor);
    }
    expect(Math.abs(value)).toBeLessThan(0.001);
  });

  it('clamp restricts numeric values to [min, max]', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(4, 0, 10)).toBe(4);
  });

  it('returns identity transform when prefersReducedMotion is enabled', () => {
    const transform = computeLayerTransform({
      scrollY: 350,
      heroHeight: 900,
      mouseX: 0.9,
      mouseY: -0.8,
      scrollFactor: 0.48,
      mouseMaxPx: 30,
      tiltFactor: 1.0,
      isFinePointer: true,
      prefersReducedMotion: true,
    });
    expect(transform).toBe(IDENTITY_TRANSFORM);
  });

  it('disables mouse translation and 3D tilt while reducing scroll parallax on coarse pointers', () => {
    const transform = computeLayerTransform({
      scrollY: 200,
      heroHeight: 900,
      mouseX: 1,
      mouseY: -1,
      scrollFactor: 0.48,
      mouseMaxPx: 30,
      tiltFactor: 1.0,
      isFinePointer: false,
      prefersReducedMotion: false,
    });
    // safeHeight=900, maxScrollTravelPx=162, scrollProgress=200/900, scrollShift=17.28
    // expected ty = -(17.28 * 0.45) = -7.776 -> -7.78px
    expect(transform).toBe(
      'translate3d(0.00px, -7.78px, 0) rotateX(0.00deg) rotateY(0.00deg)'
    );
  });

  it('combines scroll, mouse X/Y and clamped 3D tilt in a single transform string on desktop', () => {
    const { fg } = HERO_PARALLAX_CONFIG.layers;
    const transform = computeLayerTransform({
      scrollY: 100,
      heroHeight: 900,
      mouseX: 2, // intentionally out of bounds to check clamping
      mouseY: -2,
      scrollFactor: fg.scrollFactor,
      mouseMaxPx: fg.mouseMaxPx,
      tiltFactor: fg.tiltFactor,
      isFinePointer: true,
      prefersReducedMotion: false,
    });
    // clamped nx=1, ny=-1, scrollShift=(100/900)*162*0.48=8.64:
    // tx = 30.00, ty = -30 - 8.64 = -38.64, rx = +2.50, ry = +2.50
    expect(transform).toBe(
      'translate3d(30.00px, -38.64px, 0) rotateX(2.50deg) rotateY(2.50deg)'
    );
    expect(HERO_PARALLAX_CONFIG.maxTiltDeg).toBeLessThanOrEqual(3);
    expect(HERO_PARALLAX_CONFIG.maxTiltDeg).toBeGreaterThanOrEqual(2);
  });

  it('bounds foreground vertical shift within bleed even past the Hero height', () => {
    const { fg } = HERO_PARALLAX_CONFIG.layers;
    const transform = computeLayerTransform({
      scrollY: 2000,
      heroHeight: 900,
      mouseX: 0,
      mouseY: -1,
      scrollFactor: fg.scrollFactor,
      mouseMaxPx: fg.mouseMaxPx,
      tiltFactor: fg.tiltFactor,
      isFinePointer: true,
      prefersReducedMotion: false,
    });
    const match = transform.match(/translate3d\([^,]+,\s*([-\d.]+)px,/);
    expect(match).not.toBeNull();
    const ty = Number(match[1]);
    expect(Math.abs(ty)).toBeLessThanOrEqual(108);
  });
});
