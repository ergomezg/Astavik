'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, CircleOff } from 'lucide-react';
import { bikeProducts } from '../../data/bike-products';
import { formatCOP } from '../../lib/format';
import { useModalBehavior } from '../../hooks/useModalBehavior';

type DisciplineFilter = 'ALL' | 'RUTA' | 'GRAVEL' | 'MONTAÑA';
type PriceRangeFilter = 'ALL' | 'UNDER_10M' | '10M_20M' | 'OVER_20M';
type SortOption = 'FEATURED' | 'PRICE_ASC' | 'PRICE_DESC';

const DISCIPLINES: Array<{ id: DisciplineFilter; label: string }> = [
  { id: 'ALL', label: 'TODAS' },
  { id: 'RUTA', label: 'RUTA' },
  { id: 'GRAVEL', label: 'GRAVEL' },
  { id: 'MONTAÑA', label: 'MONTAÑA' },
];

export const BikesCatalogClient: React.FC = () => {
  const searchParams = useSearchParams();
  const [discipline, setDiscipline] = useState<DisciplineFilter>('ALL');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('ALL');
  const [sortBy, setSortBy] = useState<SortOption>('FEATURED');
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  const closeBottomSheet = useCallback(() => setIsBottomSheetOpen(false), []);
  useModalBehavior(isBottomSheetOpen, closeBottomSheet);

  useEffect(() => {
    const param = searchParams.get('disciplina')?.toUpperCase();
    if (param === 'RUTA' || param === 'GRAVEL' || param === 'MONTAÑA') {
      setDiscipline(param);
    }
  }, [searchParams]);

  const filteredBikes = useMemo(() => {
    let list = [...bikeProducts];

    if (discipline !== 'ALL') {
      list = list.filter((b) => b.category.toUpperCase() === discipline);
    }

    if (priceRange === 'UNDER_10M') {
      list = list.filter((b) => b.priceCOP < 10000000);
    } else if (priceRange === '10M_20M') {
      list = list.filter((b) => b.priceCOP >= 10000000 && b.priceCOP <= 20000000);
    } else if (priceRange === 'OVER_20M') {
      list = list.filter((b) => b.priceCOP > 20000000);
    }

    if (sortBy === 'PRICE_ASC') {
      list.sort((a, b) => a.priceCOP - b.priceCOP);
    } else if (sortBy === 'PRICE_DESC') {
      list.sort((a, b) => b.priceCOP - a.priceCOP);
    }

    return list;
  }, [discipline, priceRange, sortBy]);

  const resetFilters = () => {
    setDiscipline('ALL');
    setPriceRange('ALL');
    setSortBy('FEATURED');
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 border-b border-tech-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <h1 className="text-white font-display font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter mb-4">
            BICICLETAS DE{' '}
            <span className="text-brand-orange block md:inline">ALTO RENDIMIENTO</span>
          </h1>
          <p className="text-[#8E9192] text-sm sm:text-base md:text-lg leading-relaxed">
            Desbloquea tu potencial. Cuadros de carbono de Alto Módulo y aleaciones de aluminio de grado aeroespacial, ensambladas con componentes premium, estas máquinas devoran kilómetros. Aerodinámica que corta el viento, transferencia de potencia inmediata y un diseño impecable.
          </p>
        </div>

        {/* Subcategory Tabs */}
        <div
          role="tablist"
          aria-label="Disciplinas de bicicletas"
          className="flex items-center justify-start sm:justify-center gap-3 sm:gap-6 md:gap-12 mb-6 sm:mb-8 border-b border-tech-border pb-4 uppercase font-bold text-xs sm:text-sm tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap px-2 sm:px-0"
        >
          {DISCIPLINES.map((tab) => {
            const active = discipline === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDiscipline(tab.id)}
                className={`py-2 px-1 min-h-[44px] transition-colors border-b-2 ${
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
        <div className="mb-6">
          <h2 className="text-white font-display font-black text-2xl md:text-3xl uppercase tracking-tight mb-1">
            EL NÚCLEO
          </h2>
          <p className="text-[#8E9192] text-xs md:text-sm font-normal">
            Geometría de competición, máxima rigidez torsional y transferencia de potencia pura.
          </p>
        </div>

        {/* Mobile Filter Trigger Bar */}
        <div className="md:hidden flex items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => setIsBottomSheetOpen(true)}
            aria-label="Abrir filtros y ordenamiento"
            className="flex-1 bg-surface-low border border-tech-border hover:border-brand-orange px-4 py-3 min-h-[44px] rounded-tech flex items-center justify-between text-xs font-mono text-white transition-colors"
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-orange" />
              <span className="font-bold uppercase tracking-wider">FILTROS Y ORDEN</span>
            </div>
            <span className="bg-surface-high text-white text-[10px] px-2 py-0.5 rounded-tech font-mono">
              {discipline === 'ALL' ? 'TODAS' : discipline}
            </span>
          </button>
          <div className="bg-surface-low border border-tech-border px-4 py-3 min-h-[44px] rounded-tech flex items-center justify-center text-xs font-mono text-white font-bold">
            {filteredBikes.length} {filteredBikes.length === 1 ? 'modelo' : 'modelos'}
          </div>
        </div>

        {/* Desktop Control Bar */}
        <div className="hidden md:flex bg-surface-low border border-tech-border p-4 rounded-tech mb-8 items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-[#8E9192]">FILTRAR POR:</span>
            <select
              aria-label="Filtrar bicicletas por precio"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRangeFilter)}
              className="bg-surface-dim border border-tech-border text-white text-xs px-3 py-2 min-h-[40px] rounded-tech focus:border-brand-orange outline-none"
            >
              <option value="ALL">Precio: Todos</option>
              <option value="UNDER_10M">Hasta $10.000.000 COP</option>
              <option value="10M_20M">$10.000.000 - $20.000.000 COP</option>
              <option value="OVER_20M">Más de $20.000.000 COP</option>
            </select>
          </div>
          <div className="flex items-center gap-4 text-[#8E9192]">
            <span className="text-white font-bold">
              {filteredBikes.length} {filteredBikes.length === 1 ? 'modelo' : 'modelos'}
            </span>
            <span className="border-r border-tech-border h-4" />
            <div className="flex items-center gap-2">
              <span>Ordenar:</span>
              <select
                aria-label="Ordenar bicicletas"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-surface-dim border border-tech-border text-white text-xs px-3 py-2 min-h-[40px] rounded-tech focus:border-brand-orange outline-none"
              >
                <option value="FEATURED">Destacados</option>
                <option value="PRICE_ASC">Precio: Menor a Mayor</option>
                <option value="PRICE_DESC">Precio: Mayor a Menor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bicycles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredBikes.length === 0 ? (
            <div className="col-span-full py-16 text-center border border-dashed border-tech-border rounded-card bg-surface-low/50 px-6">
              <CircleOff className="w-12 h-12 text-brand-orange mx-auto mb-3" />
              <h3 className="text-white font-display font-bold text-xl uppercase mb-2">
                NO SE ENCONTRARON MODELOS
              </h3>
              <p className="text-[#8E9192] text-xs font-mono mb-6">
                No hay bicicletas que coincidan con la disciplina o rango de precio seleccionado.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-void-black text-xs font-bold font-mono px-6 py-3 min-h-[44px] rounded-tech transition-colors uppercase tracking-widest"
              >
                REINICIAR FILTROS
              </button>
            </div>
          ) : (
            filteredBikes.map((bike) => (
              <article
                key={bike.id}
                className="bg-surface-low border border-tech-border rounded-card p-6 flex flex-col justify-between hover:border-brand-orange transition-all group"
              >
                <div>
                  <Link
                    href={`/bicicletas/${bike.slug}`}
                    className="relative w-full aspect-[3/2] bg-surface-dim rounded-tech overflow-hidden mb-4 p-4 flex items-center justify-center"
                  >
                    {bike.badges && bike.badges.length > 0 && (
                      <div className="absolute top-3 left-3 flex gap-2 z-10">
                        {bike.badges.map((badge) => (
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
                      src={bike.cardImageSrc}
                      alt={bike.name}
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  <span className="text-brand-orange text-xs font-mono tracking-widest uppercase">
                    {bike.specsTag}
                  </span>
                  <h3 className="text-white font-display font-bold text-xl uppercase mt-1 mb-2">
                    <Link
                      href={`/bicicletas/${bike.slug}`}
                      className="hover:text-brand-orange transition-colors"
                    >
                      {bike.name}
                    </Link>
                  </h3>
                  <p className="text-[#8E9192] text-xs mb-4 leading-relaxed">
                    {bike.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-tech-border pt-4 gap-3">
                  <span className="text-brand-orange font-display font-bold text-lg sm:text-xl">
                    {formatCOP(bike.priceCOP)}
                  </span>
                  <Link
                    href={`/bicicletas/${bike.slug}`}
                    className="bg-brand-orange hover:bg-brand-orange-hover text-void-black text-xs font-bold px-5 py-2.5 min-h-[44px] rounded-tech transition-all font-mono uppercase tracking-wider hover:-translate-y-0.5 flex items-center justify-center"
                  >
                    COMPRAR
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet Filter Modal */}
      {isBottomSheetOpen && (
        <div
          id="filter-bottom-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Filtros y ordenamiento para móviles"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBottomSheet();
          }}
          className="fixed inset-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-sm flex flex-col justify-end"
        >
          <div className="bg-surface-low border-t-2 border-brand-orange border-x border-tech-border rounded-t-card max-h-[85vh] overflow-y-auto p-6 shadow-2xl w-full max-w-lg mx-auto">
            <div className="w-12 h-1 bg-surface-high rounded-full mx-auto mb-4" />

            <div className="flex items-center justify-between border-b border-tech-border pb-4 mb-5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-orange" />
                <h3 className="text-white font-display font-bold text-base uppercase">
                  FILTROS Y ORDEN
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBottomSheetOpen(false)}
                aria-label="Cerrar filtros"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#8E9192] hover:text-white rounded-tech"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-mono text-[#8E9192] uppercase mb-2">
                DISCIPLINA:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {DISCIPLINES.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDiscipline(tab.id)}
                    className={`py-2.5 px-3 text-xs font-mono font-bold rounded-tech min-h-[44px] ${
                      discipline === tab.id
                        ? 'border-2 border-brand-orange bg-brand-orange/10 text-brand-orange'
                        : 'border border-tech-border text-[#8E9192]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="mobile-price-range" className="block text-xs font-mono text-[#8E9192] uppercase mb-2">
                RANGO DE PRECIO:
              </label>
              <select
                id="mobile-price-range"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeFilter)}
                className="w-full bg-surface-dim border border-tech-border text-white text-base md:text-sm px-4 py-3 min-h-[44px] rounded-tech focus:border-brand-orange outline-none font-mono"
              >
                <option value="ALL">Precio: Todos los rangos</option>
                <option value="UNDER_10M">Hasta $10.000.000 COP</option>
                <option value="10M_20M">$10.000.000 - $20.000.000 COP</option>
                <option value="OVER_20M">Más de $20.000.000 COP</option>
              </select>
            </div>

            <div className="mb-6">
              <label htmlFor="mobile-sort-by" className="block text-xs font-mono text-[#8E9192] uppercase mb-2">
                ORDENAR POR:
              </label>
              <select
                id="mobile-sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full bg-surface-dim border border-tech-border text-white text-base md:text-sm px-4 py-3 min-h-[44px] rounded-tech focus:border-brand-orange outline-none font-mono"
              >
                <option value="FEATURED">Destacados de Competición</option>
                <option value="PRICE_ASC">Precio: Menor a Mayor</option>
                <option value="PRICE_DESC">Precio: Mayor a Menor</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setIsBottomSheetOpen(false);
                }}
                className="flex-1 border border-tech-border hover:border-white text-[#8E9192] hover:text-white py-3.5 min-h-[44px] text-xs font-mono font-bold uppercase rounded-tech transition-colors"
              >
                REINICIAR
              </button>
              <button
                type="button"
                onClick={() => setIsBottomSheetOpen(false)}
                className="flex-1 bg-brand-orange hover:bg-brand-orange-hover text-void-black py-3.5 min-h-[44px] text-xs font-mono font-bold uppercase rounded-tech transition-colors"
              >
                APLICAR
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
