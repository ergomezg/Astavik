'use client';

import React, { useMemo, useState } from 'react';
import { CircleOff } from 'lucide-react';
import { apparelProducts } from '../../data/catalog';
import { ApparelCategory, ApparelProduct } from '../../types/catalog';
import { formatCOP } from '../../lib/format';
import { useCartStore } from '../../stores/useCartStore';
import { useUIStore } from '../../stores/useUIStore';

type FilterTab = 'ALL' | ApparelCategory;

const TABS: Array<{ id: FilterTab; label: string; heading: string; subtitle: string }> = [
  {
    id: 'ALL',
    label: 'TODAS',
    heading: 'COLECCIÓN COMPLETA',
    subtitle: 'Aero-fit, capas base y protección térmica desarrolladas para competición.',
  },
  {
    id: 'NUCLEO',
    label: 'EL NÚCLEO',
    heading: 'EL NÚCLEO',
    subtitle: 'Aero-fit y compresión graduada para máximo rendimiento.',
  },
  {
    id: 'BASE',
    label: 'CAPAS BASE',
    heading: 'CAPAS BASE',
    subtitle: 'Ventilación continua y gestión termorreguladora en esfuerzos prolongados.',
  },
  {
    id: 'PROTECCION',
    label: 'PROTECCIÓN',
    heading: 'PROTECCIÓN',
    subtitle: 'Barrera térmica liviana, repelencia al agua y alta visibilidad 360°.',
  },
  {
    id: 'EQUIPAMIENTO',
    label: 'EQUIPAMIENTO',
    heading: 'EQUIPAMIENTO TEXTIL',
    subtitle: 'Guantes y accesorios de contacto directo con absorción de microvibraciones.',
  },
  {
    id: 'ESTILO DE VIDA',
    label: 'ESTILO DE VIDA',
    heading: 'ESTILO DE VIDA & ENDURO',
    subtitle: 'Tejidos Cordura de alta resistencia a la abrasión y elasticidad técnica.',
  },
];

export const ApparelCatalogClient: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUIStore((state) => state.showToast);

  const activeTabMeta = useMemo(
    () => TABS.find((t) => t.id === activeTab) || TABS[0],
    [activeTab]
  );

  const filteredItems = useMemo(() => {
    if (activeTab === 'ALL') return apparelProducts;
    return apparelProducts.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const getSizeFor = (item: ApparelProduct) => {
    return selectedSizes[item.id] || (item.sizes.includes('M') ? 'M' : item.sizes[0]);
  };

  const handleBuy = (item: ApparelProduct) => {
    const size = getSizeFor(item);
    addItem({
      id: item.id,
      slug: item.id,
      name: item.name,
      selectedSize: size,
      sku: item.sku,
      priceCOP: item.priceCOP,
      imageSrc: item.imageSrc,
    });
    showToast(`${item.name} (Talla ${size}) agregado al arsenal.`, 'success');
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 border-b border-tech-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <h1 className="text-white font-display font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter mb-4">
            INDUMENTARIA{' '}
            <span className="text-brand-orange block md:inline">TÉCNICA</span>
          </h1>
          <p className="text-[#8E9192] text-sm sm:text-base md:text-lg leading-relaxed">
            La fusión definitiva de aerodinámica, compresión graduada e ingeniería textil. Diseñada para romper el viento y dominar el asfalto.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Categorías de indumentaria"
          className="flex items-center justify-start md:justify-center gap-3 sm:gap-4 md:gap-8 overflow-x-auto no-scrollbar pb-4 mb-6 sm:mb-8 border-b border-tech-border text-xs font-bold tracking-widest whitespace-nowrap px-2 sm:px-0"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 min-h-[44px] border-b-2 transition-colors ${
                  active
                    ? 'text-brand-orange border-brand-orange'
                    : 'text-[#8E9192] border-transparent hover:text-brand-orange'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-white font-display font-black text-2xl md:text-3xl uppercase tracking-tight mb-1">
            {activeTabMeta.heading}
          </h2>
          <p className="text-[#8E9192] text-xs md:text-sm font-normal">
            {activeTabMeta.subtitle}
          </p>
        </div>

        {/* Apparel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.length === 0 ? (
            <div className="col-span-full py-16 text-center border border-dashed border-tech-border rounded-card bg-surface-low/50 px-6">
              <CircleOff className="w-12 h-12 text-brand-orange mx-auto mb-3" />
              <h3 className="text-white font-display font-bold text-xl uppercase mb-2">
                NO HAY PRENDAS EN ESTA CATEGORÍA
              </h3>
              <p className="text-[#8E9192] text-xs font-mono mb-6">
                Pronto lanzaremos nuevas capas para esta disciplina técnica.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('ALL')}
                className="border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-void-black text-xs font-bold font-mono px-6 py-3 min-h-[44px] rounded-tech transition-colors uppercase tracking-widest"
              >
                VER TODA LA INDUMENTARIA
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              const currentSize = getSizeFor(item);
              return (
                <article
                  key={item.id}
                  className="bg-surface-low border border-tech-border rounded-card p-6 flex flex-col justify-between hover:border-brand-orange transition-all group"
                >
                  <div>
                    <div className="relative w-full aspect-[3/2] bg-surface-dim rounded-tech mb-4 overflow-hidden p-4 flex items-center justify-center">
                      {item.badges && item.badges.length > 0 && (
                        <div className="absolute top-3 left-3 flex gap-2 z-10">
                          {item.badges.map((badge) => (
                            <span
                              key={badge.label}
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-tech font-mono ${
                                badge.variant === 'orange'
                                  ? 'bg-brand-orange text-void-black'
                                  : 'bg-surface-high text-white'
                              }`}
                            >
                              {badge.label}
                            </span>
                          ))}
                        </div>
                      )}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageSrc}
                        alt={item.altText}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-white font-display font-bold text-xl uppercase mb-2">
                      {item.name}
                    </h3>
                    <p className="text-[#8E9192] text-xs mb-4 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    {/* Ergonomic Size Selector >= 44x44px */}
                    <div className="mb-4">
                      <span className="text-[10px] font-mono text-[#8E9192] uppercase block mb-1.5">
                        TALLA:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.sizes.map((size) => {
                          const isSelected = currentSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [item.id]: size }))
                              }
                              className={`min-w-[44px] min-h-[44px] px-2 py-2 text-xs font-mono font-bold rounded-tech flex items-center justify-center transition-colors ${
                                isSelected
                                  ? 'border-2 border-brand-orange bg-brand-orange/10 text-brand-orange'
                                  : 'border border-tech-border text-[#8E9192] hover:border-brand-orange'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-tech-border pt-4 gap-3">
                      <span className="text-brand-orange font-display font-bold text-lg sm:text-xl">
                        {formatCOP(item.priceCOP)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBuy(item)}
                        className="bg-brand-orange hover:bg-brand-orange-hover text-void-black text-xs font-bold px-5 py-2.5 min-h-[44px] rounded-tech transition-all font-mono uppercase tracking-wider hover:-translate-y-0.5"
                      >
                        COMPRAR
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
