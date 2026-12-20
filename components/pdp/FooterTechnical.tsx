'use client';

import React from 'react';
import Link from 'next/link';
import { Camera, PlayCircle } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { SITE_CONFIG, getWhatsAppUrl } from '../../lib/config';

export const FooterTechnical: React.FC = () => {
  const setAuthOpen = useUIStore((state) => state.setAuthOpen);
  const showToast = useUIStore((state) => state.showToast);

  return (
    <footer className="w-full bg-void-black border-t border-tech-border px-4 sm:px-6 md:px-12 pt-12 sm:pt-16 pb-24 sm:pb-16 text-xs font-mono">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/brand/astavik-symbol.svg"
              alt="Símbolo ASTÄVIK"
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="w-7 h-7 object-contain"
            />
            <h2 className="text-white font-display font-black tracking-tighter text-2xl sm:text-3xl uppercase">
              ASTÄVIK
            </h2>
          </div>
          <p className="text-[#8E9192] leading-relaxed uppercase">
            BICICLETAS Y EQUIPAMIENTO DE ALTO RENDIMIENTO.
            <br />
            PARA CICLISTAS QUE NO ACEPTAN CONCESIONES
          </p>
        </div>

        {/* Catálogo Column */}
        <div>
          <h3 className="text-white font-display font-bold uppercase tracking-widest border-b border-tech-border pb-2 mb-4">
            CATÁLOGO
          </h3>
          <div className="flex flex-col gap-1.5 sm:gap-2 text-[#8E9192] uppercase">
            <Link
              href="/bicicletas?disciplina=RUTA"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              RUTA
            </Link>
            <Link
              href="/bicicletas?disciplina=GRAVEL"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              GRAVEL
            </Link>
            <Link
              href="/bicicletas?disciplina=MONTAÑA"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              MONTAÑA
            </Link>
            <Link
              href="/equipamiento"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              EQUIPAMIENTO
            </Link>
            <Link
              href="/indumentaria"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              INDUMENTARIA
            </Link>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white font-display font-bold uppercase tracking-widest border-b border-tech-border pb-2 mb-4">
            QUICK LINKS
          </h3>
          <div className="flex flex-col gap-1.5 sm:gap-2 text-[#8E9192] uppercase">
            <Link
              href="/taller"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              TALLER (PIT STOP)
            </Link>
            <button
              type="button"
              onClick={() =>
                showToast('Blog Técnico y Telemetría disponible en próxima entrega.', 'info')
              }
              className="text-left hover:text-brand-orange py-1 inline-flex items-center uppercase transition-colors"
            >
              BLOG / TELEMETRÍA
            </button>
            <a
              href={getWhatsAppUrl('Hola ASTÄVIK, deseo contacto con HQ Bogotá')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-orange py-1 inline-flex items-center transition-colors"
            >
              CONTACTO HQ BOGOTÁ
            </a>
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className="text-left hover:text-brand-orange py-1 inline-flex items-center uppercase transition-colors"
            >
              MI CUENTA
            </button>
          </div>
        </div>

        {/* Social Column (Sin X/Twitter según decisión de marca) */}
        <div>
          <h3 className="text-white font-display font-bold uppercase tracking-widest border-b border-tech-border pb-2 mb-4">
            SOCIAL
          </h3>
          <div className="flex flex-col gap-1.5 sm:gap-2 text-[#8E9192] uppercase">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-orange flex items-center gap-2 py-1 transition-colors"
            >
              <Camera className="w-4 h-4" /> INSTAGRAM
            </a>
            <a
              href={SITE_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-orange flex items-center gap-2 py-1 transition-colors"
            >
              <PlayCircle className="w-4 h-4" /> YOUTUBE
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-10 sm:mt-12 pt-6 border-t border-tech-border flex flex-col md:flex-row justify-between items-center gap-4 text-[#8E9192] md:pr-16">
        <p className="text-center sm:text-left">
          © 2026 ASTÄVIK PERFORMANCE LAB. TODOS LOS DERECHOS RESERVADOS.
        </p>
        <p className="text-[10px] tracking-widest text-brand-orange font-bold">
          BOGOTÁ, COLOMBIA // SYS_ID: ASTVK_2026_NEXT
        </p>
      </div>
    </footer>
  );
};
