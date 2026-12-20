import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 md:px-12 py-20 border-b border-tech-border bg-void-black">
      <div className="max-w-2xl w-full bg-surface-low border border-tech-border rounded-card p-8 sm:p-12 text-center">
        <div className="inline-flex items-center gap-2 text-brand-orange text-xs font-mono uppercase tracking-widest border border-brand-orange/40 bg-brand-orange/10 px-3 py-1.5 rounded-tech mb-6">
          <Compass className="w-4 h-4" />
          <span>TELEMETRÍA // RUTA NO ENCONTRADA</span>
        </div>

        <h1 className="text-brand-orange font-display font-black text-7xl sm:text-8xl tracking-tighter leading-none mb-4">
          404
        </h1>

        <h2 className="text-white font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-4">
          ESTA RUTA ESTÁ FUERA DE CIRCUITO
        </h2>

        <p className="text-[#8E9192] text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-8">
          La dirección que buscas no existe o fue movida dentro del ecosistema ASTÄVIK Performance Lab.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-bold text-xs uppercase tracking-widest px-6 py-3.5 min-h-[48px] rounded-tech transition-transform hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>VOLVER AL INICIO</span>
          </Link>
          <Link
            href="/bicicletas"
            className="w-full sm:w-auto border border-tech-border hover:border-brand-orange text-white hover:text-brand-orange font-mono font-bold text-xs uppercase tracking-widest px-6 py-3.5 min-h-[48px] rounded-tech transition-colors inline-flex items-center justify-center"
          >
            EXPLORAR BICICLETAS
          </Link>
        </div>
      </div>
    </section>
  );
}
