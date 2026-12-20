import { describe, it, expect, beforeAll } from 'vitest';
import { formatCOP } from '../lib/format';
import { calculateBiomechSize } from '../stores/useBiomechanicsStore';
import { bikeProducts, getBikeBySlug } from '../data/bike-products';

// Mock storage before loading persistent stores
const memoryMap = new Map();
globalThis.localStorage = {
  getItem: (key) => memoryMap.get(key) ?? null,
  setItem: (key, value) => {
    memoryMap.set(key, String(value));
  },
  removeItem: (key) => {
    memoryMap.delete(key);
  },
  clear: () => {
    memoryMap.clear();
  },
  get length() {
    return memoryMap.size;
  },
  key: (index) => Array.from(memoryMap.keys())[index] ?? null,
};
globalThis.window = globalThis;

let useCartStore;

beforeAll(async () => {
  const storeMod = await import('../stores/useCartStore');
  useCartStore = storeMod.useCartStore;
});

describe('PDP Biomechanics & Formatting Engine', () => {
  it('formats COP currency strictly as $18.500.000 COP', () => {
    const formatted = formatCOP(18500000);
    expect(formatted).toBe('$18.500.000 COP');
  });

  it('calculates biomechanical size XS, S, M, L, XL accurately (including weighted mixed proportions)', () => {
    expect(calculateBiomechSize(160, 74)).toBe('XS');
    expect(calculateBiomechSize(170, 78)).toBe('S');
    expect(calculateBiomechSize(176, 82)).toBe('M');
    expect(calculateBiomechSize(184, 86)).toBe('L');
    expect(calculateBiomechSize(184, 82)).toBe('L');
    expect(calculateBiomechSize(192, 91)).toBe('XL');
  });

  it('validates canonical bike product data integrity for ASTÄVIK Carbon Pro', () => {
    const bike = getBikeBySlug('astavik-carbon-pro-2025');
    expect(bike).toBeDefined();
    expect(bike?.name).toBe('ASTÄVIK Carbon Pro');
    expect(bike?.priceCOP).toBe(18500000);
    expect(bike?.quickTelemetry.weightKg).toBe(6.82);
    expect(bike?.quickTelemetry.drivetrain).toBe('DURA-ACE DI2 12S');
    expect(bike?.quickTelemetry.inspectionPoints).toBe(120);
    expect(bike?.gallery.viewerVersion).toBe('ASTÄVIK LAB VIEWER v3.4');
    expect(bike?.gallery.items).toHaveLength(4);
    expect(bike?.componentMatrix.components).toHaveLength(6);
    expect(bike?.geometry.specs).toHaveLength(6);
  });

  it('handles cart store operations (addItem, updateQuantity, getTotalCOP, removeItem)', () => {
    const store = useCartStore.getState();
    store.clearCart();

    store.addItem({
      id: 'bike-cp25',
      slug: 'astavik-carbon-pro-2025',
      name: 'Astāvik Carbon Pro',
      selectedSize: 'M',
      sku: 'AST-CP25',
      priceCOP: 18500000,
      imageSrc: '/assets/images/bikes/bike-carbon-pro-studio.webp',
    });

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
    expect(useCartStore.getState().getTotalCOP()).toBe(18500000);

    const persisted = globalThis.localStorage.getItem('astavik-cart-storage');
    expect(persisted).toBeTruthy();
    const parsedPersisted = JSON.parse(persisted);
    expect(parsedPersisted.state.items).toHaveLength(1);
    // Ephemeral UI flag isDrawerOpen must NOT be persisted
    expect(parsedPersisted.state.isDrawerOpen).toBeUndefined();

    // Immutable increment when adding same item again
    const prevItemRef = useCartStore.getState().items[0];
    store.addItem({
      id: 'bike-cp25',
      slug: 'astavik-carbon-pro-2025',
      name: 'Astāvik Carbon Pro',
      selectedSize: 'M',
      sku: 'AST-CP25',
      priceCOP: 18500000,
      imageSrc: '/assets/images/bikes/bike-carbon-pro-studio.webp',
    });
    expect(prevItemRef.quantity).toBe(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
    expect(useCartStore.getState().getTotalCOP()).toBe(37000000);

    store.updateQuantity('bike-cp25', 'M', -1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);

    store.removeItem('bike-cp25', 'M');
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(useCartStore.getState().getTotalCOP()).toBe(0);

    const persistedEmpty = globalThis.localStorage.getItem('astavik-cart-storage');
    expect(JSON.parse(persistedEmpty).state.items).toHaveLength(0);
  });
});
