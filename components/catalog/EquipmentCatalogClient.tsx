'use client';

import React, { useMemo, useState } from 'react';
import { Plus, Clock, MessageCircle } from 'lucide-react';
import { equipmentProducts } from '../../data/catalog';
import { EquipmentCategory } from '../../types/catalog';
import { formatCOP } from '../../lib/format';
import { getWhatsAppUrl } from '../../lib/config';
import { useCartStore } from '../../stores/useCartStore';
import { useUIStore } from '../../stores/useUIStore';

type FilterTab = 'ALL' | EquipmentCategory;

const TABS: Array<{
  id: FilterTab;
  label: string;
  heading: string;
  subtitle: string;
  comingSoon?: boolean;
}> = [
  {
    id: 'ALL',
    label: 'TODOS',
    heading: 'ECOSISTEMA DE PRECISIÓN',
    subtitle:
      'Telemetría avanzada, potenciómetros de carbono y sensores biométricos calibrados en laboratorio.',
  },
  {
    id: 'ELECTRÓNICA',
    label: 'ELECTRÓNICA Y TELEMETRÍA',
    heading: 'ELECTRÓNICA Y TELEMETRÍA',
    subtitle:
      'Precisión algorítmica. Monitoreo en tiempo real de métricas biomecánicas y navegación GPS.',
  },
  {
    id: 'COMPONENTES',
    label: 'COMPONENTES Y MEJORAS',
    heading: 'COMPONENTES Y MEJORAS',
    subtitle:
      'Transmisión, potenciómetros y componentes en carbono forjado para máxima transferencia de vatios.',
  },
  {
    id: 'TALLER',
    label: 'TALLER Y MANTENIMIENTO',
    heading: 'TALLER Y MANTENIMIENTO',
    subtitle:
      'Herramientas dinamométricas y consumibles de competición de grado laboratorio.',
    comingSoon: true,
  },
  {
    id: 'TRANSPORTE',
    label: 'TRANSPORTE',
    heading: 'TRANSPORTE',
    subtitle: 'Maletas rígidas y portabicicletas blindados para traslados de competición.',
    comingSoon: true,
  },
  {
    id: 'HIDRATACIÓN',
    label: 'HIDRATACIÓN',
    heading: 'HIDRATACIÓN',
    subtitle: 'Portabidones en carbono ultraligero y sistemas aerodinámicos de hidratación.',
    comingSoon: true,
  },
  {
    id: 'EQUIPAMIENTO PERSONALES',
    label: 'EQUIPAMIENTO PERSONAL',
    heading: 'EQUIPAMIENTO PERSONAL',
    subtitle: 'Cascos aerodinámicos, gafas fotocromáticas y protección certificada.',
    comingSoon: true,
  },
];

export const EquipmentCatalogClient: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUIStore((state) => state.showToast);

  const activeTabMeta = useMemo(
    () => TABS.find((t) => t.id === activeTab) || TABS[0],
    [activeTab]
  );

  const filteredItems = useMemo(() => {
    if (activeTab === 'ALL') return equipmentProducts;
    return equipmentProducts.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const handleAdd = (item: (typeof equipmentProducts)[number]) => {
    addItem({
      id: item.id,
      slug: item.id,
      name: item.name,
      selectedSize: 'ÚNICA',
      sku: item.sku,
      priceCOP: item.priceCOP,
      imageSrc: item.imageSrc,
    });
    showToast(`${item.name} agregado al arsenal.`, 'success');
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 border-b border-tech-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <h1 className="text-white font-display font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter mb-4">
            EQUIPAMIENTO DE{' '}
            <span className="text-brand-orange block md:inline">PRECISIÓN</span>
          </h1>
          <p className="text-[#8E9192] text-sm sm:text-base md:text-lg leading-relaxed">
            La perfección técnica reside en los detalles. Cada accesorio en el ecosistema ASTÄVIK está diseñado bajo estrictos parámetros de ingeniería para optimizar la aerodinámica, minimizar el peso y maximizar la transferencia de potencia.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Categorías de equipamiento"
          className="flex items-center justify-start lg:justify-center lg:flex-wrap gap-3 sm:gap-4 lg:gap-x-6 lg:gap-y-2 overflow-x-auto no-scrollbar pb-4 mb-6 sm:mb-8 border-b border-tech-border text-xs font-bold tracking-widest whitespace-nowrap px-2 sm:px-0"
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
                className={`py-2 px-1.5 min-h-[44px] border-b-2 transition-colors inline-flex items-center gap-1.5 ${
                  active
                    ? 'text-brand-orange border-brand-orange'
                    : 'text-[#8E9192] border-transparent hover:text-brand-orange'
                }`}
              >
                <span>{tab.label}</span>
                {tab.comingSoon && (
                  <span className="text-[9px] font-mono bg-surface-high text-[#C4C7C7] px-1.5 py-0.5 rounded-tech">
                    PRÓX.
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Section Subtitle */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-white font-display font-black text-2xl md:text-3xl uppercase tracking-tight mb-1">
            {activeTabMeta.heading}
          </h2>
          <p className="text-[#8E9192] text-xs md:text-sm font-normal">
            {activeTabMeta.subtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.length === 0 ? (
            <div className="col-span-full py-16 text-center border border-dashed border-brand-orange/40 rounded-card bg-surface-low/60 px-6">
              <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/40 text-brand-orange text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-tech mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>PRÓXIMAMENTE EN LABORATORIO</span>
              </div>
              <h3 className="text-white font-display font-bold text-xl sm:text-2xl uppercase mb-2">
                {activeTabMeta.heading}
              </h3>
              <p className="text-[#8E9192] text-xs sm:text-sm font-mono max-w-lg mx-auto mb-6">
                Esta línea técnica está en fase de calibración e importación. Escríbenos por WhatsApp para reservas prioritarias o pedidos especiales bajo encargo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hola ASTÄVIK, deseo consultar disponibilidad anticipada en la categoría ${activeTabMeta.heading}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-void-black text-xs font-bold font-mono px-6 py-3 min-h-[44px] rounded-tech transition-colors uppercase tracking-widest inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>CONSULTAR POR WHATSAPP</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab('ALL')}
                  className="w-full sm:w-auto border border-tech-border hover:border-brand-orange text-white hover:text-brand-orange text-xs font-bold font-mono px-6 py-3 min-h-[44px] rounded-tech transition-colors uppercase tracking-widest"
                >
                  VER TODO EL EQUIPAMIENTO
                </button>
              </div>
            </div>
          ) : (
            filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-surface-low border border-tech-border rounded-card p-6 flex flex-col justify-between hover:border-brand-orange transition-all group"
              >
                <div>
                  <div className="relative w-full aspect-[3/2] bg-surface-dim rounded-tech mb-4 overflow-hidden p-4 flex items-center justify-center">
                    {item.badge && (
                      <span
                        className={`absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-tech font-mono z-10 ${
                          item.badge.variant === 'orange'
                            ? 'bg-brand-orange text-void-black'
                            : 'bg-surface-high text-white'
                        }`}
                      >
                        {item.badge.label}
                      </span>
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

                <div className="flex items-center justify-between border-t border-tech-border pt-4 gap-3">
                  <span className="text-brand-orange font-display font-bold text-lg sm:text-xl">
                    {formatCOP(item.priceCOP)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAdd(item)}
                    aria-label={`Agregar ${item.name} al arsenal`}
                    className="bg-brand-orange hover:bg-brand-orange-hover text-void-black text-xs font-bold font-mono px-4 py-2.5 min-h-[44px] rounded-tech transition-all flex items-center justify-center gap-1 uppercase tracking-wider hover:-translate-y-0.5"
                  >
                    <Plus className="w-4 h-4" strokeWidth={2.5} />
                    <span>AGREGAR</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
