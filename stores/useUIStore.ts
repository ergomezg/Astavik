import { create } from 'zustand';

interface AuthUser {
  email: string;
  name: string;
}

interface ToastMessage {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning';
}

interface UIState {
  isSearchOpen: boolean;
  isAuthOpen: boolean;
  isMobileNavOpen: boolean;
  isCheckoutOpen: boolean;
  authUser: AuthUser | null;
  toast: ToastMessage | null;

  setSearchOpen: (open: boolean) => void;
  setAuthOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setAuthUser: (user: AuthUser | null) => void;
  showToast: (message: string, type?: 'info' | 'success' | 'warning') => void;
  clearToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSearchOpen: false,
  isAuthOpen: false,
  isMobileNavOpen: false,
  isCheckoutOpen: false,
  authUser: null,
  toast: null,

  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setAuthOpen: (open) => set({ isAuthOpen: open }),
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  setCheckoutOpen: (open) => set({ isCheckoutOpen: open }),
  setAuthUser: (user) => set({ authUser: user }),
  showToast: (message, type = 'info') =>
    set({ toast: { id: Date.now(), message, type } }),
  clearToast: () => set({ toast: null }),
}));
