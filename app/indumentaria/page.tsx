import React from 'react';
import type { Metadata } from 'next';
import { ApparelCatalogClient } from '@/components/catalog/ApparelCatalogClient';

export const metadata: Metadata = {
  title: 'Indumentaria Técnica | ASTÄVIK Performance Lab',
  description:
    'Jerseys aero, bib-shorts de compresión graduada y capas técnicas de ciclismo de competición en COP.',
};

export default function IndumentariaPage() {
  return <ApparelCatalogClient />;
}
