'use client';

import React, { useCallback, useState } from 'react';
import { X, Lock, ShieldCheck, CheckCircle2, AlertTriangle } from 'lucide-react';
import { formatCOP } from '../../lib/format';
import { BikeProduct } from '../../types/bike';
import { useCartStore } from '../../stores/useCartStore';
import { useModalBehavior } from '../../hooks/useModalBehavior';

interface WompiCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: BikeProduct;
  selectedSize?: string;
}

export const WompiCheckoutModal: React.FC<WompiCheckoutModalProps> = ({
  isOpen,
  onClose,
  product,
  selectedSize,
}) => {
  const cartItems = useCartStore((state) => state.items);
  const getTotalCOP = useCartStore((state) => state.getTotalCOP);
  const clearCart = useCartStore((state) => state.clearCart);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);

  const [paymentMethod, setPaymentMethod] = useState<'PSE' | 'CARD' | 'BANCOLOMBIA' | 'NEQUI'>('PSE');
  const [buyerName, setBuyerName] = useState('');
  const [buyerDoc, setBuyerDoc] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [txStatus, setTxStatus] = useState<'IDLE' | 'APPROVED' | 'DECLINED'>('IDLE');
  const [txReference, setTxReference] = useState('');
  const [paidAmount, setPaidAmount] = useState(0);
  const [paidSummary, setPaidSummary] = useState('');

  const handleClose = useCallback(() => {
    setTxStatus('IDLE');
    setIsProcessing(false);
    setFormError(null);
    onClose();
  }, [onClose]);

  useModalBehavior(isOpen, handleClose);

  if (!isOpen) return null;

  const isDirectBikeMode = Boolean(product);
  const totalCOP = isDirectBikeMode && product ? product.priceCOP : getTotalCOP();

  const executePayment = (simulateDecline: boolean) => {
    if (totalCOP <= 0) return;

    const cleanDoc = buyerDoc.replace(/\D/g, '');
    if (!buyerName.trim() || !buyerEmail.trim() || !buyerAddress.trim()) {
      setFormError('Completa todos los campos obligatorios del comprador.');
      return;
    }
    if (cleanDoc.length < 5 || cleanDoc.length > 15) {
      setFormError('Ingresa un número de documento válido (5 a 15 dígitos).');
      return;
    }

    setFormError(null);
    const currentTotal = totalCOP;
    const summaryLabel =
      isDirectBikeMode && product
        ? `${product.name} (Talla ${selectedSize || 'M'})`
        : `${cartItems.reduce((sum, i) => sum + i.quantity, 0)} artículo(s) del Arsenal ASTÄVIK`;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (simulateDecline) {
        // Gotcha #4: en DECLINED nunca se vacía el carrito
        setTxStatus('DECLINED');
        return;
      }

      setPaidAmount(currentTotal);
      setPaidSummary(summaryLabel);
      setTxReference(`WMP-AST-${Date.now().toString().slice(-6)}`);
      setTxStatus('APPROVED');

      // Vaciar carrito únicamente tras confirmación APPROVED
      if (!isDirectBikeMode) {
        clearCart();
        setDrawerOpen(false);
      }
    }, 1000);
  };

  const handlePay = (e: React.FormEvent, simulateDecline = false) => {
    e.preventDefault();
    executePayment(simulateDecline);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pasarela Wompi Colombia"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isProcessing) handleClose();
      }}
      className="fixed inset-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div className="bg-surface-dim border border-tech-border rounded-card max-w-lg w-full p-6 sm:p-8 flex flex-col gap-6 shadow-[0_30px_70px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto no-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-tech-border pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-tech bg-brand-orange flex items-center justify-center text-void-black font-display font-black text-sm">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-white font-display font-black text-base uppercase tracking-tight">
                  CHECKOUT SEGURO WOMPI
                </h3>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded">
                  SANDBOX COP
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#8E9192]">
                TRANSACCIÓN CIFRADA CON BANCOLOMBIA &amp; RED ACH COLOMBIA
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar modal de pago Wompi"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#8E9192] hover:text-white rounded-tech hover:bg-surface-low transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {txStatus === 'APPROVED' ? (
          <div className="py-6 flex flex-col items-center text-center gap-4 animate-fadeIn">
            <CheckCircle2 className="w-16 h-16 text-brand-orange" />
            <h4 className="text-white font-display font-black text-2xl uppercase">
              ¡ORDEN CONFIRMADA CON ÉXITO!
            </h4>
            <p className="text-xs font-mono text-[#C4C7C7] max-w-sm">
              Tu pedido <strong className="text-white">{paidSummary}</strong> ha ingresado a la línea de despacho en el Laboratorio Central de Bogotá.
            </p>
            <div className="bg-surface-low border border-tech-border rounded-tech p-4 w-full text-xs font-mono text-left space-y-1.5">
              <div className="flex justify-between text-[#8E9192]">
                <span>ID TRANSACCIÓN:</span>
                <span className="text-white font-bold">{txReference}</span>
              </div>
              <div className="flex justify-between text-[#8E9192]">
                <span>VALOR PAGADO:</span>
                <span className="text-brand-orange font-bold">{formatCOP(paidAmount)}</span>
              </div>
              <div className="flex justify-between text-[#8E9192]">
                <span>MÉTODO:</span>
                <span className="text-white">{paymentMethod}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-bold py-3.5 min-h-[44px] rounded-tech transition-all uppercase tracking-wider text-xs"
            >
              CONTINUAR EXPLORANDO
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => handlePay(e, false)} className="flex flex-col gap-5">
            {txStatus === 'DECLINED' && (
              <div className="p-3.5 bg-red-950/50 border border-red-700/80 rounded-tech flex items-start gap-3 text-xs font-mono text-red-200">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold uppercase text-red-300">TRANSACCIÓN RECHAZADA (DECLINED)</p>
                  <p className="mt-0.5 text-[11px]">
                    Tus productos siguen protegidos en tu carrito. Puedes reintentar con otro método de pago.
                  </p>
                </div>
              </div>
            )}

            {/* Resumen del Pedido */}
            <div className="bg-surface-low border border-tech-border rounded-tech p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                {isDirectBikeMode && product ? (
                  <>
                    <h4 className="text-white font-display font-bold text-sm uppercase truncate">
                      {product.name}
                    </h4>
                    <p className="text-[11px] font-mono text-[#8E9192]">
                      Talla: <span className="text-brand-orange font-bold">{selectedSize || 'M'}</span> // SKU: {product.sku}
                    </p>
                  </>
                ) : (
                  <>
                    <h4 className="text-white font-display font-bold text-sm uppercase">
                      RESUMEN DE ARSENAL ({cartItems.reduce((a, b) => a + b.quantity, 0)} ÍTEMS)
                    </h4>
                    <p className="text-[11px] font-mono text-[#8E9192] truncate">
                      {cartItems.map((i) => `${i.quantity}x ${i.name}`).join(' · ')}
                    </p>
                  </>
                )}
              </div>
              <span className="text-brand-orange font-display font-black text-base sm:text-lg whitespace-nowrap">
                {formatCOP(totalCOP)}
              </span>
            </div>

            {/* Selector de Método de Pago */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-[#C4C7C7]">MÉTODO DE PAGO COLOMBIA:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    { id: 'PSE', label: 'PSE (Bancos)' },
                    { id: 'CARD', label: 'Tarjeta Crédito' },
                    { id: 'BANCOLOMBIA', label: 'Bancolombia' },
                    { id: 'NEQUI', label: 'Nequi QR' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-2.5 px-2.5 min-h-[44px] rounded-tech text-xs font-mono border text-center transition-all ${
                      paymentMethod === m.id
                        ? 'border-brand-orange bg-brand-orange/15 text-brand-orange font-bold'
                        : 'border-tech-border text-[#C4C7C7] hover:border-[#404040]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Datos de Comprador (Guest Checkout) */}
            <div className="space-y-3">
              {formError && (
                <div className="p-3 bg-brand-orange/10 border border-brand-orange text-brand-orange text-xs font-mono rounded-tech">
                  {formError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wompi-name" className="block text-[11px] font-mono text-[#8E9192] mb-1">
                    NOMBRE COMPLETO *
                  </label>
                  <input
                    id="wompi-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Ej. Carlos Valverde"
                    className="w-full bg-surface-low border border-tech-border rounded-tech px-3 py-2.5 min-h-[44px] text-base md:text-xs text-white focus:border-brand-orange focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="wompi-doc" className="block text-[11px] font-mono text-[#8E9192] mb-1">
                    DOCUMENTO IDENTIDAD (C.C.) *
                  </label>
                  <input
                    id="wompi-doc"
                    type="text"
                    inputMode="numeric"
                    required
                    value={buyerDoc}
                    onChange={(e) => setBuyerDoc(e.target.value)}
                    placeholder="Ej. 1020304050"
                    className="w-full bg-surface-low border border-tech-border rounded-tech px-3 py-2.5 min-h-[44px] text-base md:text-xs text-white focus:border-brand-orange focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wompi-email" className="block text-[11px] font-mono text-[#8E9192] mb-1">
                    CORREO ELECTRÓNICO *
                  </label>
                  <input
                    id="wompi-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="ciclista@astavik.co"
                    className="w-full bg-surface-low border border-tech-border rounded-tech px-3 py-2.5 min-h-[44px] text-base md:text-xs text-white focus:border-brand-orange focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="wompi-address" className="block text-[11px] font-mono text-[#8E9192] mb-1">
                    DIRECCIÓN DE ENTREGA (COLOMBIA) *
                  </label>
                  <input
                    id="wompi-address"
                    type="text"
                    required
                    value={buyerAddress}
                    onChange={(e) => setBuyerAddress(e.target.value)}
                    placeholder="Cra 15 # 93-60, Bogotá"
                    className="w-full bg-surface-low border border-tech-border rounded-tech px-3 py-2.5 min-h-[44px] text-base md:text-xs text-white focus:border-brand-orange focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 border-t border-tech-border space-y-2.5">
              <button
                type="submit"
                disabled={isProcessing || totalCOP <= 0}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-black text-sm uppercase py-4 rounded-tech transition-all flex items-center justify-center gap-2 disabled:opacity-50 min-h-[48px]"
              >
                {isProcessing ? (
                  <span>CONECTANDO CON SERVIDORES WOMPI...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>PAGAR {formatCOP(totalCOP)} CON {paymentMethod}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isProcessing || totalCOP <= 0}
                onClick={() => executePayment(true)}
                className="w-full border border-tech-border hover:border-red-500/60 text-[#8E9192] hover:text-red-300 font-mono text-[11px] uppercase py-2.5 min-h-[44px] rounded-tech transition-colors disabled:opacity-40"
              >
                Simular rechazo bancario (Sandbox DECLINED)
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-[#8E9192]">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
                <span>Transacción protegida. El carrito se conserva ante rechazos.</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
