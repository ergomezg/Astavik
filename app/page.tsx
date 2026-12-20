import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getHomeFeaturedBikes } from '@/data/bike-products';
import { formatCOP } from '@/lib/format';

export default function HomePage() {
  const featuredBikes = getHomeFeaturedBikes();

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[75vh] sm:min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-tech-border py-12 sm:py-16 md:py-24">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/hero/hero-cyclist-poc-forest.webp"
            alt="Ciclista de élite en ruta de montaña ASTÄVIK"
            width={2560}
            height={1440}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[70%_center] sm:object-[65%_center] lg:object-center contrast-125 opacity-55"
          />
          <div className="absolute inset-0 opacity-85">
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-transparent to-void-black" />
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 w-full flex flex-col items-start justify-center">
          <h1 className="text-brand-orange font-display font-black leading-[0.88] tracking-tighter text-5xl sm:text-7xl md:text-8xl lg:text-[11vw] uppercase mb-4 sm:mb-6 drop-shadow-2xl">
            ELITE O
            <br />
            <span className="text-white">NADA</span>.
          </h1>

          <div className="max-w-xl border-l-2 border-brand-orange pl-4 sm:pl-6 my-3 sm:my-4">
            <p className="text-white text-sm sm:text-base md:text-lg font-mono tracking-tight leading-snug">
              SIN CONCESIONES. SIN EXCUSAS.
              <br />
              MÁQUINAS DE PURO RENDIMIENTO.
            </p>
          </div>

          <Link
            href="/bicicletas"
            className="mt-6 sm:mt-8 w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-void-black uppercase text-xs sm:text-sm font-bold tracking-widest px-6 sm:px-8 py-4 min-h-[48px] rounded-tech transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-3"
          >
            <span>DOMINA AHORA</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </div>
      </section>

      {/* DISCIPLINES SELECTOR */}
      <section aria-label="Disciplinas ASTÄVIK" className="border-b border-tech-border">
        <h2 className="sr-only">Disciplinas de Ciclismo</h2>
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-tech-border">
          <Link
            href="/bicicletas?disciplina=RUTA"
            className="p-6 sm:p-8 lg:p-12 flex flex-col gap-3 sm:gap-4 bg-void-black hover:bg-surface-low transition-colors group"
          >
            <span className="text-brand-orange font-display font-black text-4xl sm:text-5xl md:text-6xl">
              01
            </span>
            <h3 className="text-white font-display font-bold text-xl sm:text-2xl uppercase group-hover:text-brand-orange transition-colors">
              RUTA
            </h3>
            <p className="text-[#8E9192] text-xs sm:text-sm leading-relaxed">
              Máquinas de precisión diseñadas para la velocidad pura y máxima eficiencia aerodinámica en asfalto.
            </p>
          </Link>

          <Link
            href="/bicicletas?disciplina=GRAVEL"
            className="p-6 sm:p-8 lg:p-12 flex flex-col gap-3 sm:gap-4 bg-void-black hover:bg-surface-low transition-colors group"
          >
            <span className="text-brand-orange font-display font-black text-4xl sm:text-5xl md:text-6xl">
              02
            </span>
            <h3 className="text-white font-display font-bold text-xl sm:text-2xl uppercase group-hover:text-brand-orange transition-colors">
              GRAVEL
            </h3>
            <p className="text-[#8E9192] text-xs sm:text-sm leading-relaxed">
              Versatilidad sin límites para conquistar terrenos mixtos con estabilidad y control absoluto.
            </p>
          </Link>

          <Link
            href="/bicicletas?disciplina=MONTAÑA"
            className="p-6 sm:p-8 lg:p-12 flex flex-col gap-3 sm:gap-4 bg-void-black hover:bg-surface-low transition-colors group"
          >
            <span className="text-brand-orange font-display font-black text-4xl sm:text-5xl md:text-6xl">
              03
            </span>
            <h3 className="text-white font-display font-bold text-xl sm:text-2xl uppercase group-hover:text-brand-orange transition-colors">
              MONTAÑA
            </h3>
            <p className="text-[#8E9192] text-xs sm:text-sm leading-relaxed">
              Ingeniería robusta para dominar los senderos más técnicos y exigentes con tracción total.
            </p>
          </Link>
        </div>
      </section>

      {/* EL ARSENAL FEATURED PRODUCTS */}
      <section className="py-12 sm:py-16 md:py-20 border-b border-tech-border">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-12 border-b border-tech-border pb-4 gap-3 sm:gap-0">
            <div>
              <span className="text-brand-orange text-xs font-bold tracking-widest uppercase font-mono">
                SELECCIÓN OFICIAL
              </span>
              <h2 className="text-white font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter">
                EL ARSENAL
              </h2>
            </div>
            <Link
              href="/bicicletas"
              className="text-brand-orange hover:text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-b border-brand-orange pb-1 font-mono transition-colors min-h-[44px]"
            >
              <span>VER TODO</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {featuredBikes.map((bike) => (
              <article
                key={bike.id}
                className="bg-surface-low rounded-card border border-tech-border p-4 sm:p-6 flex flex-col justify-between hover:border-tech-border-bright transition-all group"
              >
                <Link
                  href={`/bicicletas/${bike.slug}`}
                  className="relative w-full aspect-[3/2] bg-surface-dim rounded-tech overflow-hidden mb-4 sm:mb-6 p-4 flex items-center justify-center"
                >
                  {bike.badges?.[0] && (
                    <span className="absolute top-3 left-3 bg-brand-orange text-void-black text-[10px] font-bold px-2 py-1 uppercase rounded-tech font-mono z-10">
                      {bike.badges[0].label}
                    </span>
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bike.cardImageSrc}
                    alt={bike.name}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div>
                  <span className="text-brand-orange text-[11px] sm:text-xs font-mono tracking-widest uppercase">
                    {bike.specsTag}
                  </span>
                  <h3 className="text-white font-display font-bold text-xl sm:text-2xl uppercase mt-1 mb-4">
                    {bike.name}
                  </h3>
                  <div className="flex items-center justify-between border-t border-tech-border pt-4 gap-3">
                    <span className="text-white font-display font-bold text-lg sm:text-xl md:text-2xl">
                      {formatCOP(bike.priceCOP)}
                    </span>
                    <Link
                      href={`/bicicletas/${bike.slug}`}
                      className="border border-surface-high hover:border-white text-white text-xs uppercase font-bold tracking-widest px-4 py-2 min-h-[44px] rounded-tech hover:bg-white hover:text-void-black transition-colors font-mono flex items-center justify-center"
                    >
                      INSPECCIONAR
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS SECTION */}
      <section aria-label="Métricas de rendimiento" className="py-12 sm:py-16 border-b border-tech-border">
        <h2 className="sr-only">Métricas ASTÄVIK Performance Lab</h2>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-tech-border text-center">
          <div className="p-4 sm:p-6">
            <span className="text-brand-orange font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter block mb-2">
              250+
            </span>
            <h3 className="text-white font-display font-bold text-xs sm:text-sm uppercase tracking-widest">
              CICLISTAS RODANDO
            </h3>
          </div>
          <div className="p-4 sm:p-6">
            <span className="text-brand-orange font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter block mb-2">
              178+
            </span>
            <h3 className="text-white font-display font-bold text-xs sm:text-sm uppercase tracking-widest">
              BICICLETAS CERTIFICADAS VENDIDAS
            </h3>
          </div>
          <div className="p-4 sm:p-6">
            <span className="text-brand-orange font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter block mb-2">
              100%
            </span>
            <h3 className="text-white font-display font-bold text-xs sm:text-sm uppercase tracking-widest">
              SATISFACCIÓN EN REPARACIONES
            </h3>
          </div>
        </div>
      </section>

      {/* AGGRESSIVE MANIFESTO BANNER */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-orange text-void-black border-b border-tech-border relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-tight md:leading-none tracking-tighter mb-6 sm:mb-8">
            &ldquo;IMPLACABLE. RÁPIDA. EXIGE TODO LO QUE TIENES.&rdquo;
          </h2>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-void-black rounded-full overflow-hidden border-2 border-void-black shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/athletes/athlete-valverde-avatar.webp"
                alt="A. Valverde - Piloto Pro ASTÄVIK"
                width={274}
                height={274}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale aspect-square"
              />
            </div>
            <div className="text-left font-mono">
              <p className="font-bold uppercase text-sm sm:text-base tracking-wider">
                A. VALVERDE
              </p>
              <p className="text-[10px] sm:text-xs uppercase tracking-widest opacity-90 border-t border-void-black/30 pt-0.5">
                PILOTO PRO // ID: 8993
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
