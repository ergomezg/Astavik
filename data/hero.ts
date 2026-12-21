export interface HeroCta {
  label: string;
  href: string;
}

export interface HeroLayerAssets {
  bg: string;
  midBack: string;
  midFront: string;
  fg: string;
}

export interface HeroHeaderProps {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  subtitle?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta | null;
  layers?: Partial<HeroLayerAssets>;
  textLayerZIndex?: 35 | 50;
  ariaLabel?: string;
}

export const DEFAULT_HERO_LAYERS: HeroLayerAssets = {
  bg: '/images/hero/layer-bg.webp',
  midBack: '/images/hero/layer-mid-back.webp',
  midFront: '/images/hero/layer-mid-front.webp',
  fg: '/images/hero/layer-fg.webp',
};

export const DEFAULT_HERO_PROPS: Required<
  Pick<HeroHeaderProps, 'title' | 'subtitle' | 'primaryCta' | 'textLayerZIndex'>
> &
  HeroHeaderProps = {
  eyebrow: 'PERFORMANCE LAB // BOGOTÁ',
  title: 'ELITE O',
  titleHighlight: 'NADA.',
  subtitle: 'SIN CONCESIONES. SIN EXCUSAS. MÁQUINAS DE PURO RENDIMIENTO.',
  primaryCta: {
    label: 'DOMINA AHORA',
    href: '/bicicletas',
  },
  secondaryCta: {
    label: 'INGRESO A PITS',
    href: '/taller',
  },
  layers: DEFAULT_HERO_LAYERS,
  textLayerZIndex: 50,
  ariaLabel: 'Hero principal ASTÄVIK Performance Lab',
};
