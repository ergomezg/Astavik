'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  DEFAULT_HERO_LAYERS,
  DEFAULT_HERO_PROPS,
  type HeroCta,
  type HeroHeaderProps,
} from '@/data/hero';
import {
  HERO_PARALLAX_CONFIG,
  IDENTITY_TRANSFORM,
  clamp,
  computeLayerTransform,
  lerp,
} from '@/lib/hero-parallax';

export type { HeroHeaderProps, HeroCta };

const STOP_EPSILON = 0.001;

export const HeroHeader: React.FC<HeroHeaderProps> = ({
  eyebrow = DEFAULT_HERO_PROPS.eyebrow,
  title = DEFAULT_HERO_PROPS.title,
  titleHighlight = DEFAULT_HERO_PROPS.titleHighlight,
  subtitle = DEFAULT_HERO_PROPS.subtitle,
  primaryCta = DEFAULT_HERO_PROPS.primaryCta,
  secondaryCta = DEFAULT_HERO_PROPS.secondaryCta,
  layers,
  textLayerZIndex = DEFAULT_HERO_PROPS.textLayerZIndex,
  ariaLabel = DEFAULT_HERO_PROPS.ariaLabel,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const midBackLayerRef = useRef<HTMLDivElement | null>(null);
  const midFrontLayerRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const fgLayerRef = useRef<HTMLDivElement | null>(null);

  const rafIdRef = useRef<number | null>(null);
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });
  const scrollYRef = useRef(0);
  const heroHeightRef = useRef(800);
  const isFinePointerRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const resolvedLayers = {
    bg: layers?.bg ?? DEFAULT_HERO_LAYERS.bg,
    midBack: layers?.midBack ?? DEFAULT_HERO_LAYERS.midBack,
    midFront: layers?.midFront ?? DEFAULT_HERO_LAYERS.midFront,
    fg: layers?.fg ?? DEFAULT_HERO_LAYERS.fg,
  };

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    isFinePointerRef.current = pointerQuery.matches;
    reducedMotionRef.current = reducedMotionQuery.matches;
    scrollYRef.current = window.scrollY;
    heroHeightRef.current =
      sectionRef.current?.offsetHeight || window.innerHeight || 800;

    const resetTransforms = () => {
      const refs = [
        bgLayerRef.current,
        midBackLayerRef.current,
        midFrontLayerRef.current,
        textLayerRef.current,
        fgLayerRef.current,
      ];
      for (const el of refs) {
        if (el) {
          el.style.transform = IDENTITY_TRANSFORM;
        }
      }
    };

    const applyFrame = () => {
      if (reducedMotionRef.current) {
        resetTransforms();
        return;
      }

      const common = {
        scrollY: scrollYRef.current,
        heroHeight: heroHeightRef.current,
        mouseX: currentMouseRef.current.x,
        mouseY: currentMouseRef.current.y,
        isFinePointer: isFinePointerRef.current,
        prefersReducedMotion: reducedMotionRef.current,
      };

      const { bg, midBack, midFront, text, fg } = HERO_PARALLAX_CONFIG.layers;

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = computeLayerTransform({
          ...common,
          scrollFactor: bg.scrollFactor,
          mouseMaxPx: bg.mouseMaxPx,
          tiltFactor: bg.tiltFactor,
        });
      }
      if (midBackLayerRef.current) {
        midBackLayerRef.current.style.transform = computeLayerTransform({
          ...common,
          scrollFactor: midBack.scrollFactor,
          mouseMaxPx: midBack.mouseMaxPx,
          tiltFactor: midBack.tiltFactor,
        });
      }
      if (midFrontLayerRef.current) {
        midFrontLayerRef.current.style.transform = computeLayerTransform({
          ...common,
          scrollFactor: midFront.scrollFactor,
          mouseMaxPx: midFront.mouseMaxPx,
          tiltFactor: midFront.tiltFactor,
        });
      }
      if (textLayerRef.current) {
        textLayerRef.current.style.transform = computeLayerTransform({
          ...common,
          scrollFactor: text.scrollFactor,
          mouseMaxPx: text.mouseMaxPx,
          tiltFactor: text.tiltFactor,
        });
      }
      if (fgLayerRef.current) {
        fgLayerRef.current.style.transform = computeLayerTransform({
          ...common,
          scrollFactor: fg.scrollFactor,
          mouseMaxPx: fg.mouseMaxPx,
          tiltFactor: fg.tiltFactor,
        });
      }
    };

    const tick = () => {
      if (reducedMotionRef.current) {
        currentMouseRef.current.x = 0;
        currentMouseRef.current.y = 0;
        targetMouseRef.current.x = 0;
        targetMouseRef.current.y = 0;
        resetTransforms();
        rafIdRef.current = null;
        return;
      }

      const targetX = isFinePointerRef.current ? targetMouseRef.current.x : 0;
      const targetY = isFinePointerRef.current ? targetMouseRef.current.y : 0;

      currentMouseRef.current.x = lerp(
        currentMouseRef.current.x,
        targetX,
        HERO_PARALLAX_CONFIG.lerpFactor
      );
      currentMouseRef.current.y = lerp(
        currentMouseRef.current.y,
        targetY,
        HERO_PARALLAX_CONFIG.lerpFactor
      );

      const dx = Math.abs(targetX - currentMouseRef.current.x);
      const dy = Math.abs(targetY - currentMouseRef.current.y);

      if (dx > STOP_EPSILON || dy > STOP_EPSILON) {
        applyFrame();
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        currentMouseRef.current.x = targetX;
        currentMouseRef.current.y = targetY;
        applyFrame();
        rafIdRef.current = null;
      }
    };

    const ensureLoopRunning = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
      ensureLoopRunning();
    };

    const handleResize = () => {
      heroHeightRef.current =
        sectionRef.current?.offsetHeight || window.innerHeight || 800;
      scrollYRef.current = window.scrollY;
      ensureLoopRunning();
    };

    const handlePointerChange = (event: MediaQueryListEvent) => {
      isFinePointerRef.current = event.matches;
      if (!event.matches) {
        targetMouseRef.current.x = 0;
        targetMouseRef.current.y = 0;
      }
      ensureLoopRunning();
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        targetMouseRef.current.x = 0;
        targetMouseRef.current.y = 0;
        currentMouseRef.current.x = 0;
        currentMouseRef.current.y = 0;
        if (rafIdRef.current !== null) {
          window.cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
        resetTransforms();
      } else {
        ensureLoopRunning();
      }
    };

    const sectionEl = sectionRef.current;
    const handleMouseMove = (event: MouseEvent) => {
      if (!isFinePointerRef.current || reducedMotionRef.current || !sectionEl) {
        return;
      }
      const rect = sectionEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const nx = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      targetMouseRef.current.x = nx;
      targetMouseRef.current.y = ny;
      ensureLoopRunning();
    };

    const handleMouseLeave = () => {
      targetMouseRef.current.x = 0;
      targetMouseRef.current.y = 0;
      ensureLoopRunning();
    };

    applyFrame();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    pointerQuery.addEventListener('change', handlePointerChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    sectionEl?.addEventListener('mousemove', handleMouseMove, { passive: true });
    sectionEl?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      pointerQuery.removeEventListener('change', handlePointerChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      sectionEl?.removeEventListener('mousemove', handleMouseMove);
      sectionEl?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className="relative isolate h-screen min-h-[600px] w-full overflow-hidden border-b border-tech-border bg-void-black"
    >
      <div
        className="relative w-full h-full"
        style={{ perspective: '1200px' }}
      >
        {/* Capa 1: Fondo lejano */}
        <div
          ref={bgLayerRef}
          aria-hidden="true"
          className="absolute -inset-12 pointer-events-none"
          style={{
            zIndex: HERO_PARALLAX_CONFIG.layers.bg.zIndex,
            willChange: 'transform',
            transform: IDENTITY_TRANSFORM,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedLayers.bg}
            alt=""
            width={1920}
            height={1072}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-center scale-[1.12] pointer-events-none select-none brightness-90 contrast-110"
          />
        </div>

        {/* Capa 2: Plano medio-trasero */}
        <div
          ref={midBackLayerRef}
          aria-hidden="true"
          className="absolute -inset-12 pointer-events-none"
          style={{
            zIndex: HERO_PARALLAX_CONFIG.layers.midBack.zIndex,
            willChange: 'transform',
            transform: IDENTITY_TRANSFORM,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedLayers.midBack}
            alt=""
            width={1920}
            height={1072}
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-center scale-[1.12] pointer-events-none select-none brightness-90"
          />
        </div>

        {/* Capa 3: Plano medio-frontal (ciclista) */}
        <div
          ref={midFrontLayerRef}
          aria-hidden="true"
          className="absolute -inset-12 pointer-events-none"
          style={{
            zIndex: HERO_PARALLAX_CONFIG.layers.midFront.zIndex,
            willChange: 'transform',
            transform: IDENTITY_TRANSFORM,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedLayers.midFront}
            alt=""
            width={1920}
            height={1072}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-[74%_center] sm:object-[66%_center] lg:object-center scale-[1.12] pointer-events-none select-none"
          />
        </div>

        {/* Capa 5: Primer plano */}
        <div
          ref={fgLayerRef}
          aria-hidden="true"
          className="absolute -inset-12 pointer-events-none"
          style={{
            zIndex: HERO_PARALLAX_CONFIG.layers.fg.zIndex,
            willChange: 'transform',
            transform: IDENTITY_TRANSFORM,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedLayers.fg}
            alt=""
            width={1920}
            height={1072}
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-left sm:object-center scale-[1.12] pointer-events-none select-none"
          />
        </div>

        {/* Capa 4: Texto HTML editable y semántico */}
        <div
          className="absolute inset-0 flex items-center pointer-events-none"
          style={{ zIndex: textLayerZIndex }}
        >
          <div
            ref={textLayerRef}
            className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 w-full flex flex-col items-start justify-center"
            style={{
              willChange: 'transform',
              transform: IDENTITY_TRANSFORM,
            }}
          >
            {eyebrow && (
              <span className="pointer-events-auto select-text font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-brand-orange border border-brand-orange/40 bg-void-black/70 backdrop-blur-sm px-3 py-1.5 rounded-tech mb-4 sm:mb-5">
                {eyebrow}
              </span>
            )}

            <h1 className="pointer-events-auto select-text text-brand-orange font-display font-black leading-[0.88] tracking-tighter text-5xl sm:text-7xl md:text-8xl lg:text-[9.5vw] xl:text-[132px] uppercase mb-4 sm:mb-6 drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]">
              {title}
              {titleHighlight && (
                <>
                  <br />
                  <span className="text-white">{titleHighlight}</span>
                </>
              )}
            </h1>

            <div className="pointer-events-auto select-text max-w-xl border-l-2 border-brand-orange pl-4 sm:pl-6 my-3 sm:my-4 bg-void-black/35 py-2 pr-4 rounded-r-tech backdrop-blur-[2px]">
              <p className="text-[#F4F2F1] text-sm sm:text-base md:text-lg font-mono tracking-tight leading-snug">
                {subtitle}
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto pointer-events-auto">
              <Link
                href={primaryCta.href}
                className="bg-brand-orange hover:bg-brand-orange-hover text-void-black uppercase text-xs sm:text-sm font-bold tracking-widest px-6 sm:px-8 py-4 min-h-[48px] rounded-tech transition-colors flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-void-black"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </Link>

              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="border border-white/40 hover:border-brand-orange bg-void-black/70 hover:bg-void-black/90 backdrop-blur-sm text-white hover:text-brand-orange uppercase text-xs sm:text-sm font-bold tracking-widest px-6 sm:px-8 py-4 min-h-[48px] rounded-tech transition-colors font-mono flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
