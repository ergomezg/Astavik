import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { WorkshopClient } from '@/components/workshop/WorkshopClient';

export const metadata: Metadata = {
  title: 'Taller Técnico (Ingreso a Pits) | ASTÄVIK Performance Lab',
  description:
    'Agenda mantenimiento de grado profesional, ajuste de telemetría Di2/AXS y limpieza ultrasónica en HQ ASTÄVIK Bogotá.',
};

export default function TallerPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-6 py-24 text-center text-xs font-mono text-[#8E9192]">
          CARGANDO MÓDULO DE PITS...
        </div>
      }
    >
      <WorkshopClient />
    </Suspense>
  );
}
