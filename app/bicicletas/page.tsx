import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { BikesCatalogClient } from '@/components/catalog/BikesCatalogClient';

export const metadata: Metadata = {
  title: 'Bicicletas de Alto Rendimiento | ASTÄVIK Performance Lab',
  description:
    'Catálogo oficial ASTÄVIK: Ruta, Gravel, Contrarreloj y Montaña en carbono de alto módulo y aleación aeroespacial con precios en COP.',
};

export default function BicicletasPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-6 py-24 text-center text-xs font-mono text-[#8E9192]">
          CARGANDO ARSENAL DE BICICLETAS...
        </div>
      }
    >
      <BikesCatalogClient />
    </Suspense>
  );
}
