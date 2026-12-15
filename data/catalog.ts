import {
  ApparelProduct,
  EquipmentProduct,
  SearchIndexItem,
  WorkshopProtocol,
} from '../types/catalog';
import { bikeProducts } from './bike-products';

export const equipmentProducts: EquipmentProduct[] = [
  {
    id: 'eq-gps-edge-pro',
    sku: 'AST-EQ01',
    name: 'ASTÄVIK Core GPS Edge Pro',
    category: 'ELECTRÓNICA',
    description:
      'Navegación aeroespacial, pantalla OLED de alto contraste y análisis de potencia dual integrado.',
    priceCOP: 2850000,
    imageSrc: '/assets/images/equipment/equipment-core-gps-edge-pro.webp',
    altText: 'Ciclocomputador GPS ASTÄVIK Core Edge Pro',
    badge: { label: 'AERO', variant: 'orange' },
  },
  {
    id: 'eq-potenciometro-dual',
    sku: 'AST-EQ02',
    name: 'Potenciómetro Dual Axis Carbon',
    category: 'COMPONENTES',
    description:
      'Precisión de +/- 1%. Construcción en carbono forjado para máxima rigidez y ligereza extrema.',
    priceCOP: 4100000,
    imageSrc: '/assets/images/equipment/equipment-potenciometro-dual.webp',
    altText: 'Potenciómetro Dual Axis Carbon para biela',
  },
  {
    id: 'eq-banda-cardiaca',
    sku: 'AST-EQ03',
    name: 'Banda Cardíaca Biometric Sync',
    category: 'ELECTRÓNICA',
    description:
      'Transmisión dual ANT+/BLE, tela técnica antibacterial y medición precisa en condiciones extremas.',
    priceCOP: 420000,
    imageSrc: '/assets/images/equipment/equipment-banda-cardiaca.webp',
    altText: 'Banda Cardíaca Biometric Sync ANT+/BLE',
    badge: { label: 'ESSENTIAL', variant: 'neutral' },
  },
];

export const apparelProducts: ApparelProduct[] = [
  {
    id: 'app-aero-jersey-v3',
    sku: 'AST-AP01',
    name: 'Aero Pro Jersey V3',
    category: 'NUCLEO',
    categoryLabel: 'El Núcleo',
    description:
      'Tejido acanalado de baja resistencia al aire y panal respirable de secado ultra rápido.',
    priceCOP: 450000,
    imageSrc: '/assets/images/apparel/apparel-aero-pro-jersey-v3.webp',
    altText: 'Aero Pro Jersey V3',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badges: [
      { label: 'AERO', variant: 'orange' },
      { label: 'PRO', variant: 'neutral' },
    ],
  },
  {
    id: 'app-bib-endurance-chamois',
    sku: 'AST-AP02',
    name: 'Bib-Short Endurance Carbon',
    category: 'NUCLEO',
    categoryLabel: 'El Núcleo',
    description:
      'Badana de densidad ultra alta con inserciones de hilo de carbono para neutralizar vibraciones.',
    priceCOP: 520000,
    imageSrc: '/assets/images/apparel/apparel-bib-short-chamois.webp',
    altText: 'Bib-Short Endurance Carbon',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'app-aero-ls-orange',
    sku: 'AST-AP03',
    name: 'Aero Long Sleeve V2 (Naranja)',
    category: 'PROTECCION',
    categoryLabel: 'Protección',
    description:
      'Protección térmica liviana con tratamiento repelente al agua y detalles reflectivos 360°.',
    priceCOP: 480000,
    imageSrc: '/assets/images/apparel/apparel-aero-jersey-orange.webp',
    altText: 'Aero Long Sleeve V2 Naranja',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'app-aero-ls-black',
    sku: 'AST-AP04',
    name: 'Aero Long Sleeve V2 (Negro)',
    category: 'PROTECCION',
    categoryLabel: 'Protección',
    description:
      'Ingeniería aeroespacial textil en negro void con compresión micrométrica graduada.',
    priceCOP: 480000,
    imageSrc: '/assets/images/apparel/apparel-aero-long-sleeve-blk.webp',
    altText: 'Aero Long Sleeve V2 Negro',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'app-bib-endurance-lateral',
    sku: 'AST-AP05',
    name: 'Bib-Short Endurance Carbon (Panel Lateral)',
    category: 'NUCLEO',
    categoryLabel: 'El Núcleo',
    description:
      'Corte anatómico articulado con paneles antiroce y terminaciones en corte láser.',
    priceCOP: 520000,
    imageSrc: '/assets/images/apparel/apparel-bib-short-lateral.webp',
    altText: 'Bib-Short Endurance Carbon Lateral',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'app-bib-endurance-dorsal',
    sku: 'AST-AP06',
    name: 'Bib-Short Endurance Carbon (Dorsal Mesh)',
    category: 'BASE',
    categoryLabel: 'Capas Base',
    description:
      'Tirantes en malla técnica ultra elástica de ventilación continua para esfuerzos extremos.',
    priceCOP: 520000,
    imageSrc: '/assets/images/apparel/apparel-bib-short-rear.webp',
    altText: 'Bib-Short Endurance Carbon Dorsal',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'app-guantes-aero-pro',
    sku: 'AST-AP07',
    name: 'Guantes Aero Pro',
    category: 'EQUIPAMIENTO',
    categoryLabel: 'Equipamiento',
    description:
      'Palma en microfibra perforada con absorción de microvibraciones y corte aero sin velcro.',
    priceCOP: 520000,
    imageSrc: '/assets/images/apparel/apparel-gloves-technical.webp',
    altText: 'Guantes Aero Pro',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'app-pantalon-enduro',
    sku: 'AST-AP08',
    name: 'Pantalón Enduro Technical',
    category: 'ESTILO DE VIDA',
    categoryLabel: 'Estilo de Vida',
    description:
      'Tejido Cordura resistente a la abrasión con elasticidad cuatridireccional para descenso agresivo.',
    priceCOP: 480000,
    imageSrc: '/assets/images/apparel/apparel-pants-enduro-orange.webp',
    altText: 'Pantalón Enduro Technical',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'app-jersey-radikal-red',
    sku: 'AST-AP09',
    name: 'Jersey Manga Larga Radikal Red',
    category: 'PROTECCION',
    categoryLabel: 'Protección',
    description:
      'Edición de alta visibilidad técnica en rojo profundo con control de humedad de grado profesional.',
    priceCOP: 480000,
    imageSrc: '/assets/images/apparel/apparel-jersey-radikal-red.webp',
    altText: 'Jersey Manga Larga Radikal Red',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
];

export const workshopProtocols: WorkshopProtocol[] = [
  {
    id: 'pit-mantenimiento-pro',
    name: 'Mantenimiento Pro',
    description:
      'Desensamble completo, inspección de rodamientos, limpieza ultrasónica de transmisión, lubricación con cerámica y torque digital.',
    priceCOP: 250000,
    icon: 'build',
    featuredInCards: true,
  },
  {
    id: 'pit-ajuste-telemetria',
    name: 'Ajuste de Telemetría',
    description:
      'Sincronización de grupos electrónicos (Di2, AXS, EPS), actualización de firmware, ajuste micrométrico de desviadores y purgado de frenos de alto rendimiento.',
    priceCOP: 180000,
    icon: 'tune',
    featuredInCards: true,
  },
  {
    id: 'pit-limpieza-ultrasonica',
    name: 'Limpieza Ultrasónica',
    description:
      'Restauración profunda a nivel molecular para cassettes, cadenas y platos. Elimina el 99.9% de contaminantes para reducir la fricción al mínimo.',
    priceCOP: 90000,
    icon: 'water_drop',
    featuredInCards: true,
  },
  {
    id: 'pit-overhaul-integral',
    name: 'Protocolo Overhaul Integral',
    description:
      'Revisión estructural completa, purgado integral, reemplazo de rodamientos sellados y calibración biomecánica de taller.',
    priceCOP: 450000,
    icon: 'build',
    featuredInCards: false,
  },
];

export function getGlobalSearchIndex(): SearchIndexItem[] {
  const bikes: SearchIndexItem[] = bikeProducts.map((b) => ({
    id: b.id,
    name: b.name,
    category: 'Bicicletas',
    sub: b.category,
    priceCOP: b.priceCOP,
    type: 'bike',
    href: `/bicicletas/${b.slug}`,
    imageSrc: b.cardImageSrc,
    sku: b.sku,
  }));

  const equipment: SearchIndexItem[] = equipmentProducts.map((e) => ({
    id: e.id,
    name: e.name,
    category: 'Equipamiento',
    sub: e.category,
    priceCOP: e.priceCOP,
    type: 'equipment',
    href: '/equipamiento',
    imageSrc: e.imageSrc,
    sku: e.sku,
  }));

  const apparel: SearchIndexItem[] = apparelProducts.map((a) => ({
    id: a.id,
    name: a.name,
    category: 'Indumentaria',
    sub: a.categoryLabel,
    priceCOP: a.priceCOP,
    type: 'apparel',
    href: '/indumentaria',
    imageSrc: a.imageSrc,
    sku: a.sku,
  }));

  const services: SearchIndexItem[] = workshopProtocols.map((s) => ({
    id: s.id,
    name: s.name,
    category: 'Taller',
    sub: 'Pits',
    priceCOP: s.priceCOP,
    type: 'service',
    href: `/taller?servicio=${encodeURIComponent(s.name)}`,
  }));

  return [...bikes, ...equipment, ...apparel, ...services];
}
