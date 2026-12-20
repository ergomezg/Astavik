import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  bikeProducts,
  getAllBikeSlugs,
  getBikeBySlug,
  getHomeFeaturedBikes,
} from '../data/bike-products';
import {
  equipmentProducts,
  apparelProducts,
  workshopProtocols,
  getGlobalSearchIndex,
} from '../data/catalog';
import { formatCOP, normalizeSearchText } from '../lib/format';

describe('Unified Astāvik Catalog & Canonical Routing Integrity', () => {
  it('contains all 8 official bicycles with unique slugs and valid COP pricing', () => {
    expect(bikeProducts).toHaveLength(8);
    const slugs = getAllBikeSlugs();
    expect(new Set(slugs).size).toBe(8);

    for (const bike of bikeProducts) {
      expect(bike.priceCOP).toBeGreaterThan(0);
      expect(formatCOP(bike.priceCOP)).toMatch(/^\$[\d.]+ COP$/);
      expect(bike.gallery.items).toHaveLength(4);
      expect(bike.componentMatrix.components).toHaveLength(6);
      expect(bike.geometry.specs).toHaveLength(6);
    }
  });

  it('resolves both canonical slugs and legacy IDs in getBikeBySlug', () => {
    expect(getBikeBySlug('astavik-carbon-pro-2025')?.sku).toBe('AST-CP25');
    expect(getBikeBySlug('carbon-pro')?.sku).toBe('AST-CP25');
    expect(getBikeBySlug('aeter-chrono-carbon')?.priceCOP).toBe(22480000);
    expect(getBikeBySlug('chrono-carbon')?.priceCOP).toBe(22480000);
    expect(getBikeBySlug('non-existent-slug')).toBeUndefined();
  });

  it('exposes exactly 4 featured bikes for the Home El Arsenal grid', () => {
    const featured = getHomeFeaturedBikes();
    expect(featured).toHaveLength(4);
  });

  it('unifies all 24 catalog entries (8 bikes + 3 equipment + 9 apparel + 4 services) in global search index', () => {
    expect(equipmentProducts).toHaveLength(3);
    expect(apparelProducts).toHaveLength(9);
    expect(workshopProtocols).toHaveLength(4);

    const searchIndex = getGlobalSearchIndex();
    expect(searchIndex).toHaveLength(24);
    for (const entry of searchIndex) {
      expect(entry.href.startsWith('/')).toBe(true);
      expect(entry.priceCOP).toBeGreaterThan(0);
    }
  });

  it('verifies every catalog image asset exists physically inside public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const imagePaths = new Set();

    for (const bike of bikeProducts) {
      imagePaths.add(bike.cardImageSrc);
      for (const item of bike.gallery.items) {
        imagePaths.add(item.imageSrc);
      }
    }
    for (const eq of equipmentProducts) {
      imagePaths.add(eq.imageSrc);
    }
    for (const ap of apparelProducts) {
      imagePaths.add(ap.imageSrc);
    }

    for (const relPath of imagePaths) {
      const fullPath = path.join(publicDir, relPath.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing image asset: ${relPath}`).toBe(true);
    }
  });

  it('normalizes Spanish accents and ñ for accent-insensitive global search', () => {
    const searchIndex = getGlobalSearchIndex();
    const search = (q) =>
      searchIndex.filter((item) =>
        normalizeSearchText(`${item.name} ${item.category} ${item.sub} ${item.sku ?? ''}`).includes(
          normalizeSearchText(q)
        )
      );

    expect(search('montana').length).toBeGreaterThanOrEqual(2);
    expect(search('potenciometro').length).toBeGreaterThanOrEqual(1);
    expect(search('electronica').length).toBeGreaterThanOrEqual(2);
  });
});
