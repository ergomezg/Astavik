'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { getGlobalSearchIndex } from '../../data/catalog';
import { formatCOP, normalizeSearchText } from '../../lib/format';
import { SearchIndexItem } from '../../types/catalog';

const TRENDING_QUERIES = [
  'Carbon Pro',
  'Gravel X',
  'Potenciómetro',
  'Mantenimiento Pro',
];

const CATEGORY_CHIPS = ['Aero', 'Endurance', 'Gravel', 'Montaña', 'Taller'];

export const SearchOverlayModal: React.FC = () => {
  const router = useRouter();
  const isOpen = useUIStore((state) => state.isSearchOpen);
  const setOpen = useUIStore((state) => state.setSearchOpen);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const searchIndex = useMemo(() => getGlobalSearchIndex(), []);

  const results = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);
    if (!normalizedQuery) return [];
    return searchIndex.filter((item) => {
      const haystack = normalizeSearchText(
        `${item.name} ${item.category} ${item.sub} ${item.sku ?? ''}`
      );
      return haystack.includes(normalizedQuery);
    });
  }, [query, searchIndex]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, setOpen]);

  if (!isOpen) return null;

  const navigateToResult = (item: SearchIndexItem) => {
    setOpen(false);
    setQuery('');
    router.push(item.href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = results[selectedIndex];
      if (chosen) navigateToResult(chosen);
    }
  };

  return (
    <div
      id="search-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Búsqueda instantánea de productos"
      className="fixed inset-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-xl overflow-y-auto animate-fadeIn"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 py-6 sm:py-8 min-h-screen flex flex-col justify-between">
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-6 sm:pb-8">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/brand/astavik-symbol.svg"
              alt="Símbolo ASTÄVIK"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
            />
            <span className="font-display font-black text-xl uppercase tracking-tighter text-white">
              ASTÄVIK
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar buscador"
            className="group text-[#8E9192] hover:text-white text-xs font-mono tracking-widest uppercase flex items-center gap-1.5 min-h-[44px] px-2 transition-colors"
          >
            <span>CERRAR</span>
            <X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* Main Search Area */}
        <div className="my-auto py-6 sm:py-8">
          {/* Giant Input Box */}
          <div className="relative flex items-center gap-3 sm:gap-5 border-b border-tech-border focus-within:border-brand-orange transition-colors pb-4 sm:pb-6 mb-10 sm:mb-12">
            <Search className="w-7 h-7 sm:w-10 sm:h-10 text-brand-orange shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              aria-label="Buscar bicicletas, componentes, indumentaria o taller"
              placeholder="Buscar bicicletas, componentes, indumentaria o taller..."
              className="w-full bg-transparent text-white text-xl sm:text-4xl md:text-5xl font-light font-display focus:outline-none placeholder-[#404040] tracking-tight"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpiar búsqueda"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#8E9192] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Default View vs Results */}
          {!query.trim() ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              {/* Left Column */}
              <div className="lg:col-span-4 space-y-10">
                <div>
                  <h3 className="text-xs font-mono text-[#8E9192] uppercase tracking-widest mb-4">
                    BÚSQUEDAS TENDENCIA
                  </h3>
                  <ul className="space-y-2">
                    {TRENDING_QUERIES.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => setQuery(term)}
                          className="text-white hover:text-brand-orange text-sm font-medium flex items-center gap-2 group transition-colors min-h-[40px]"
                        >
                          <ArrowUpRight className="w-4 h-4 text-[#8E9192] group-hover:text-brand-orange transition-colors" />
                          <span>{term}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-mono text-[#8E9192] uppercase tracking-widest mb-4">
                    CATEGORÍAS
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {CATEGORY_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setQuery(chip)}
                        className="border border-tech-border hover:border-brand-orange hover:text-brand-orange text-white text-xs font-mono px-3.5 py-2 min-h-[44px] rounded-tech transition-colors uppercase"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: 2 Featured Visual Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push('/bicicletas/astavik-carbon-pro-2025');
                  }}
                  className="text-left relative group cursor-pointer aspect-[4/5] rounded-card overflow-hidden border border-tech-border bg-surface-low transition-all duration-300 hover:border-brand-orange"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/images/search/search-featured-carbon-pro-r.webp"
                    alt="ASTÄVIK Carbon Pro R"
                    width={600}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/40 to-transparent" />
                  <span className="absolute top-4 left-4 bg-void-black/80 border border-tech-border text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-tech">
                    PRO SERIES
                  </span>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-white font-display font-bold text-2xl uppercase tracking-tight group-hover:text-brand-orange transition-colors">
                      Carbon Pro R
                    </h4>
                    <p className="text-[#8E9192] text-xs mt-1">
                      Máxima eficiencia aerodinámica en ruta.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push('/bicicletas/gravel-x');
                  }}
                  className="text-left relative group cursor-pointer aspect-[4/5] rounded-card overflow-hidden border border-tech-border bg-surface-low transition-all duration-300 hover:border-brand-orange"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/images/search/search-featured-gravel-x.webp"
                    alt="ASTÄVIK Gravel X Unbound"
                    width={600}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black via-void-black/40 to-transparent" />
                  <span className="absolute top-4 left-4 bg-void-black/80 border border-tech-border text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-tech">
                    OFF-ROAD
                  </span>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-white font-display font-bold text-2xl uppercase tracking-tight group-hover:text-brand-orange transition-colors">
                      Gravel X Unbound
                    </h4>
                    <p className="text-[#8E9192] text-xs mt-1">
                      Rendimiento implacable en cualquier terreno.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-surface-low border border-tech-border rounded-card p-4 sm:p-6 max-w-4xl mx-auto shadow-2xl">
              <div className="flex items-center justify-between border-b border-tech-border pb-3 mb-4 gap-2 flex-wrap">
                <span className="text-xs font-mono text-brand-orange uppercase">
                  {results.length} RESULTADO{results.length === 1 ? '' : 'S'} EN TIEMPO REAL
                </span>
                <span className="text-[10px] font-mono text-[#8E9192]">
                  Usa ↑ ↓ para navegar y ENTER para abrir
                </span>
              </div>

              {results.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#8E9192]">
                  No se encontraron coincidencias para &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="max-h-[400px] overflow-y-auto divide-y divide-tech-border pr-1" role="listbox">
                  {results.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={idx === selectedIndex}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => navigateToResult(item)}
                      className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-4 transition-colors rounded-tech min-h-[56px] ${
                        idx === selectedIndex
                          ? 'bg-brand-orange/15 border-l-2 border-brand-orange'
                          : 'hover:bg-surface-dim'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-white font-display font-bold text-sm uppercase truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] font-mono text-[#8E9192] uppercase">
                          {item.category} // {item.sub}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-brand-orange font-mono font-bold text-xs sm:text-sm">
                          {formatCOP(item.priceCOP)}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#8E9192]" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Hint */}
        <div className="pt-6 border-t border-tech-border/40 text-center text-[#8E9192] text-xs font-mono">
          ASTÄVIK PERFORMANCE LAB // BÚSQUEDA INSTANTÁNEA EN MEMORIA ({searchIndex.length} ÍTEMS)
        </div>
      </div>
    </div>
  );
};
