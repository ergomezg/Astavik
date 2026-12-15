'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { useUIStore } from '../../stores/useUIStore';

const NAV_LINKS = [
  { href: '/bicicletas', label: 'BICICLETAS', highlight: false },
  { href: '/equipamiento', label: 'EQUIPAMIENTO', highlight: false },
  { href: '/indumentaria', label: 'INDUMENTARIA', highlight: false },
  { href: '/taller', label: 'TALLER', highlight: true },
];

export const HeaderNavbar: React.FC = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  const totalItemsCount = useCartStore((state) => state.getTotalItemsCount());
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);

  const setSearchOpen = useUIStore((state) => state.setSearchOpen);
  const setAuthOpen = useUIStore((state) => state.setAuthOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);
  const authUser = useUIStore((state) => state.authUser);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchOpen]);

  const badgeCount = mounted ? totalItemsCount : 0;

  return (
    <header className="sticky top-0 z-40 w-full bg-void-black/95 backdrop-blur-md border-b border-tech-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group focus:outline-none focus:ring-1 focus:ring-brand-orange rounded min-h-[44px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/brand/astavik-symbol.svg"
            alt="Símbolo ASTÄVIK"
            width={28}
            height={28}
            className="w-6 h-6 sm:w-7 sm:h-7 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-white font-display font-black text-lg sm:text-xl md:text-2xl tracking-tighter uppercase">
            ASTÄVIK
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest text-[#C4C7C7]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors flex items-center gap-1.5 py-2 ${
                  isActive
                    ? 'text-brand-orange font-bold'
                    : link.highlight
                    ? 'text-brand-orange/90 hover:text-brand-orange font-bold'
                    : 'text-[#C4C7C7] hover:text-brand-orange'
                }`}
              >
                <span>[</span> {link.label} <span>]</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Icons & Auth Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Abrir buscador técnico"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#C4C7C7] hover:text-white hover:bg-surface-low rounded-tech border border-transparent hover:border-tech-border transition-all"
          >
            <Search className="w-5 h-5" strokeWidth={1.75} />
          </button>

          {/* Cart Trigger with Counter */}
          <button
            type="button"
            aria-label={`Ver carrito de compras, ${badgeCount} productos`}
            onClick={() => setDrawerOpen(true)}
            className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-[#C4C7C7] hover:text-white hover:bg-surface-low rounded-tech border border-transparent hover:border-tech-border transition-all"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
            {badgeCount > 0 && (
              <span className="absolute top-1 right-1 bg-brand-orange text-void-black text-[10px] font-mono font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                {badgeCount}
              </span>
            )}
          </button>

          {/* Iniciar Sesión Button (Desktop) */}
          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            aria-label={authUser ? `Cuenta de ${authUser.name}` : 'Iniciar sesión'}
            className="hidden sm:flex border border-[#404040] hover:border-brand-orange hover:text-brand-orange text-white text-xs font-mono uppercase tracking-wider px-4 py-2.5 rounded-tech transition-all items-center gap-2 min-h-[44px]"
          >
            <User className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{authUser ? authUser.name.toUpperCase() : 'INICIAR SESIÓN'}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Abrir menú de navegación móvil"
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-brand-orange bg-surface-low border border-tech-border hover:border-brand-orange rounded-tech transition-colors"
          >
            <Menu className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
};
