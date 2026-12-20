import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BikeSizeKey } from '../types/bike';

export function calculateBiomechSize(height: number, inseam: number): BikeSizeKey {
  // Índice antropométrico ponderado oficial ASTÄVIK:
  // 60% entrepierna (normalizada por ratio estándar 0.46) + 40% estatura
  const effectiveHeight = height * 0.4 + (inseam / 0.46) * 0.6;
  if (effectiveHeight < 165.5) return 'XS';
  if (effectiveHeight < 172.5) return 'S';
  if (effectiveHeight < 180.5) return 'M';
  if (effectiveHeight < 190) return 'L';
  return 'XL';
}

interface BiomechanicsState {
  heightCm: number;
  inseamCm: number;
  activeSize: BikeSizeKey;
  recommendedSize: BikeSizeKey;
  isManualOverride: boolean;
  isModalOpen: boolean;

  setHeightCm: (height: number) => void;
  setInseamCm: (inseam: number) => void;
  setActiveSize: (size: BikeSizeKey) => void;
  setModalOpen: (open: boolean) => void;
  resetToRecommended: () => void;
}

export const useBiomechanicsStore = create<BiomechanicsState>()(
  persist(
    (set, get) => ({
      heightCm: 176,
      inseamCm: 82,
      activeSize: 'M',
      recommendedSize: 'M',
      isManualOverride: false,
      isModalOpen: false,

      setHeightCm: (height) => {
        const state = get();
        const recommended = calculateBiomechSize(height, state.inseamCm);
        set({
          heightCm: height,
          recommendedSize: recommended,
          activeSize: state.isManualOverride ? state.activeSize : recommended,
        });
      },

      setInseamCm: (inseam) => {
        const state = get();
        const recommended = calculateBiomechSize(state.heightCm, inseam);
        set({
          inseamCm: inseam,
          recommendedSize: recommended,
          activeSize: state.isManualOverride ? state.activeSize : recommended,
        });
      },

      setActiveSize: (size) => {
        const state = get();
        set({
          activeSize: size,
          isManualOverride: size !== state.recommendedSize,
        });
      },

      setModalOpen: (open) => set({ isModalOpen: open }),

      resetToRecommended: () => {
        const state = get();
        set({
          activeSize: state.recommendedSize,
          isManualOverride: false,
        });
      },
    }),
    {
      name: 'astavik-biomechanics-storage',
      partialize: (state) => ({
        heightCm: state.heightCm,
        inseamCm: state.inseamCm,
        activeSize: state.activeSize,
        recommendedSize: state.recommendedSize,
        isManualOverride: state.isManualOverride,
      }),
    }
  )
);
