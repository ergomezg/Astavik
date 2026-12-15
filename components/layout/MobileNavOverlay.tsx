'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, User, MapPin } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';

const MOBILE_LINKS = [
  { href: '/', code: '01', label: 'INICIO' },
  { href: '/bicicletas', code: '02', label: 'BICICLETAS' },
  { href: '/equipamiento', code: '03', label: 'EQUIPAMIENTO' },
  { href: '/indumentaria', code: '04', label: 'INDUMENTARIA' },
  { href: '/taller', code: '05', label: 'TALLER (PITS)' },
];

export const MobileNavOverlay: React.FC = () => {
  const pathname = usePathname();
  const isOpen = useUIStore((state) => state.isMobileNavOpen);
  const setOpen = useUIStore((state) => state.setMobileNavOpen);
  const setAuthOpen = useUIStore((state) => state.setAuthOpen);
  const authUser = useUIStore((state) => state.authUser);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, setOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación móvil"
      className="fixed inset-0 z-50 bg-[#0A0A0A]/98 backdrop-blur-2xl flex flex-col justify-between p-6 overflow-y-auto animate-fadeIn"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-tech-border pb-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/brand/astavik-symbol.svg"
            alt="Símbolo ASTÄVIK"
            width={24}
            height={24}
            className="w-6 h-6 object-contain"
          />
          <span className="text-white font-display font-black text-xl tracking-tighter uppercase">
            ASTÄVIK
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar menú móvil"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#8E9192] hover:text-white border border-tech-border rounded-tech"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Editorial Massive Links */}
      <nav aria-label="Menú móvil" className="my-8 flex flex-col gap-3">
        {MOBILE_LINKS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`py-3 px-2 border-b border-tech-border/50 font-display font-black text-2xl sm:text-3xl tracking-tighter uppercase flex items-baseline gap-3 transition-colors min-h-[52px] ${
                isActive
                  ? 'text-brand-orange'
                  : 'text-white hover:text-brand-orange'
              }`}
            >
              <span className="font-mono text-xs text-brand-orange">
                [ {item.code} //
              </span>
              <span>{item.label}</span>
              <span className="font-mono text-xs text-[#404040]">]</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Auth & HQ Metadata */}
      <div className="space-y-4 border-t border-tech-border pt-6">
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setAuthOpen(true);
          }}
          className="w-full bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-bold uppercase tracking-widest py-3.5 min-h-[48px] rounded-tech flex items-center justify-center gap-2 text-xs"
        >
          <User className="w-4 h-4" />
          <span>{authUser ? `CUENTA: ${authUser.name}` : 'INICIAR SESIÓN / CUENTA'}</span>
        </button>

        <div className="flex items-start gap-2 text-[11px] font-mono text-[#8E9192]">
          <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
          <div>
            <p className="text-white font-bold">HQ ASTÄVIK BOGOTÁ</p>
            <p>Cra 15 # 93-60, Local 102 · Lun-Vie 08:00-18:00 | Sáb 08:00-14:00</p>
          </div>
        </div>
      </div>
    </div>
  );
};
