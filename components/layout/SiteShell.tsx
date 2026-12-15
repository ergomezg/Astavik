'use client';

import React from 'react';
import { HeaderNavbar } from '../pdp/HeaderNavbar';
import { FooterTechnical } from '../pdp/FooterTechnical';
import { CartDrawer } from '../pdp/CartDrawer';
import { WompiCheckoutModal } from '../pdp/WompiCheckoutModal';
import { MobileNavOverlay } from './MobileNavOverlay';
import { SearchOverlayModal } from './SearchOverlayModal';
import { AuthModal } from './AuthModal';
import { WhatsAppWidget } from './WhatsAppWidget';
import { ToastNotification } from './ToastNotification';
import { useUIStore } from '../../stores/useUIStore';

interface SiteShellProps {
  children: React.ReactNode;
}

export const SiteShell: React.FC<SiteShellProps> = ({ children }) => {
  const isCheckoutOpen = useUIStore((state) => state.isCheckoutOpen);
  const setCheckoutOpen = useUIStore((state) => state.setCheckoutOpen);

  return (
    <div className="min-h-screen bg-void-black text-[#E5E2E1] flex flex-col">
      <HeaderNavbar />
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
      <FooterTechnical />
      <WhatsAppWidget />
      <CartDrawer onProceedToCheckout={() => setCheckoutOpen(true)} />
      <WompiCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
      <SearchOverlayModal />
      <AuthModal />
      <MobileNavOverlay />
      <ToastNotification />
    </div>
  );
};
