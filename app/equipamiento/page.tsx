import React from 'react';
import type { Metadata } from 'next';
import { EquipmentCatalogClient } from '@/components/catalog/EquipmentCatalogClient';

export const metadata: Metadata = {
  title: 'Equipamiento de Precisión | ASTÄVIK Performance Lab',
  description:
    'Electrónica, potenciómetros, telemetría GPS y sensores biométricos de alto rendimiento con precios en COP.',
};

export default function EquipamientoPage() {
  return <EquipmentCatalogClient />;
}
