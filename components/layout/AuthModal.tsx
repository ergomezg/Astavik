'use client';

import React, { useCallback, useState } from 'react';
import { X, Mail, Lock, Eye, EyeOff, ArrowRight, LogOut } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { useModalBehavior } from '../../hooks/useModalBehavior';

export const AuthModal: React.FC = () => {
  const isOpen = useUIStore((state) => state.isAuthOpen);
  const setOpen = useUIStore((state) => state.setAuthOpen);
  const authUser = useUIStore((state) => state.authUser);
  const setAuthUser = useUIStore((state) => state.setAuthUser);
  const showToast = useUIStore((state) => state.showToast);

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    setFeedback(null);
    setPassword('');
    setOpen(false);
  }, [setOpen]);

  useModalBehavior(isOpen, handleClose);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'register' && password.length < 6) {
      setFeedback('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    const displayName = email.split('@')[0] || 'Piloto';
    setAuthUser({ email, name: displayName });
    setPassword('');
    setFeedback(
      mode === 'login'
        ? `Acceso autorizado para ${email}.`
        : `Cuenta ASTÄVIK creada para ${email}.`
    );
    showToast(`Sesión activa: ${displayName.toUpperCase()}`, 'success');
    setTimeout(() => {
      setFeedback(null);
      setOpen(false);
    }, 900);
  };

  return (
    <div
      id="auth-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Autenticación de usuario"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 bg-[#0A0A0A]/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div className="bg-[#141414] border-t-2 border-brand-orange border-x border-b border-tech-border rounded-card w-full max-w-[460px] overflow-hidden p-7 sm:p-10 relative shadow-2xl">
        {/* Subtle Background Texture */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/auth/login-modal-chain-texture.webp"
          alt=""
          role="presentation"
          width={1920}
          height={1080}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-5 pointer-events-none mix-blend-overlay"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar ventana de autenticación"
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#8E9192] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Center Logo & Subtitle */}
        <div className="text-center mb-7 relative z-10">
          <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/brand/astavik-symbol.svg"
              alt="Símbolo ASTÄVIK"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
          </div>
          <p className="text-[11px] font-mono tracking-widest text-[#8E9192] uppercase">
            VELOCITY AND PRECISION
          </p>
        </div>

        {authUser ? (
          <div className="relative z-10 space-y-5 text-center">
            <div className="bg-[#0D0D0D] border border-tech-border rounded-tech p-4">
              <p className="text-xs font-mono text-[#8E9192] uppercase">PILOTO AUTENTICADO</p>
              <p className="text-white font-display font-bold text-lg uppercase mt-1">
                {authUser.name}
              </p>
              <p className="text-xs font-mono text-brand-orange mt-0.5">{authUser.email}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAuthUser(null);
                setPassword('');
                showToast('Sesión cerrada correctamente.', 'info');
                setOpen(false);
              }}
              className="w-full border border-tech-border hover:border-brand-orange text-white hover:text-brand-orange font-mono text-xs uppercase py-3.5 min-h-[44px] rounded-tech flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>CERRAR SESIÓN</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div>
              <label htmlFor="auth-email" className="block text-xs font-mono text-[#CCCCCC] uppercase mb-2">
                Correo Electrónico
              </label>
              <div className="flex items-center bg-[#0D0D0D] border border-tech-border rounded-tech px-4 py-2.5 min-h-[48px] focus-within:border-brand-orange transition-colors">
                <Mail className="w-4 h-4 text-[#8E9192] mr-3 shrink-0" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="usuario@ejemplo.com"
                  className="w-full bg-transparent text-white text-base md:text-sm outline-none placeholder-[#555555]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-mono text-[#CCCCCC] uppercase mb-2">
                Contraseña
              </label>
              <div className="flex items-center bg-[#0D0D0D] border border-tech-border rounded-tech pl-4 pr-1 py-1 min-h-[48px] focus-within:border-brand-orange transition-colors">
                <Lock className="w-4 h-4 text-[#8E9192] mr-3 shrink-0" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={mode === 'register' ? 6 : undefined}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-white text-base md:text-sm outline-none placeholder-[#555555]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Mostrar u ocultar contraseña"
                  className="text-[#8E9192] hover:text-white transition-colors ml-1 min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() =>
                  setFeedback(
                    email
                      ? `Instrucciones de recuperación enviadas a ${email}.`
                      : 'Ingresa tu correo arriba para enviar instrucciones de recuperación.'
                  )
                }
                className="text-[#8E9192] hover:text-white transition-colors"
              >
                Recuperar contraseña
              </button>
            </div>

            {feedback && (
              <div className="p-3 bg-brand-orange/10 border border-brand-orange text-brand-orange text-xs font-mono rounded-tech text-center">
                {feedback}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-bold uppercase tracking-wider py-4 min-h-[48px] rounded-tech flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              <span>{mode === 'login' ? 'INICIAR SESIÓN' : 'CREAR CUENTA'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-5 border-t border-tech-border/40">
              <p className="text-xs text-[#8E9192]">
                {mode === 'login' ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
                    setFeedback(null);
                  }}
                  className="text-white font-bold hover:text-brand-orange transition-colors ml-1 uppercase"
                >
                  {mode === 'login' ? 'CREAR CUENTA' : 'INICIAR SESIÓN'}
                </button>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
