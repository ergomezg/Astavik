export type EquipmentCategory =
  | 'ELECTRÓNICA'
  | 'COMPONENTES'
  | 'TALLER'
  | 'TRANSPORTE'
  | 'HIDRATACIÓN'
  | 'EQUIPAMIENTO PERSONALES';

export interface EquipmentProduct {
  id: string;
  sku: string;
  name: string;
  category: EquipmentCategory;
  description: string;
  priceCOP: number;
  imageSrc: string;
  altText: string;
  badge?: { label: string; variant: 'orange' | 'neutral' };
}

export type ApparelCategory =
  | 'NUCLEO'
  | 'BASE'
  | 'PROTECCION'
  | 'EQUIPAMIENTO'
  | 'ESTILO DE VIDA';

export interface ApparelProduct {
  id: string;
  sku: string;
  name: string;
  category: ApparelCategory;
  categoryLabel: string;
  description: string;
  priceCOP: number;
  imageSrc: string;
  altText: string;
  sizes: string[];
  badges?: Array<{ label: string; variant: 'orange' | 'neutral' }>;
}

export interface WorkshopProtocol {
  id: string;
  name: string;
  description: string;
  priceCOP: number;
  icon: 'build' | 'tune' | 'water_drop';
  featuredInCards: boolean;
}

export interface SearchIndexItem {
  id: string;
  name: string;
  category: 'Bicicletas' | 'Equipamiento' | 'Indumentaria' | 'Taller';
  sub: string;
  priceCOP: number;
  type: 'bike' | 'equipment' | 'apparel' | 'service';
  href: string;
  imageSrc?: string;
  sku?: string;
}
