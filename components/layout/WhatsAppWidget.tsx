'use client';

import React from 'react';
import { getWhatsAppUrl } from '../../lib/config';

export const WhatsAppWidget: React.FC = () => {
  return (
    <a
      href={getWhatsAppUrl('Hola ASTÄVIK, requiero asesoría técnica')}
      target="_blank"
      rel="noopener noreferrer"
      title="Asesoría Técnica WhatsApp"
      aria-label="Contactar asesoría técnica ASTÄVIK por WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 bg-whatsapp text-void-black p-3.5 rounded-tech border border-tech-border shadow-xl hover:scale-105 transition-transform flex items-center justify-center min-w-[48px] min-h-[48px]"
    >
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.228-1.157zm12.39-7.234c.058-.098.058-.196.029-.245-.029-.049-.126-.078-.264-.147-.137-.068-.813-.402-.939-.448-.126-.046-.217-.068-.31.068-.092.137-.358.448-.44.542-.081.092-.162.103-.3.035-.137-.068-.582-.214-1.109-.684-.41-.365-.688-.816-.769-.955-.081-.137-.008-.211.06-.279.062-.061.137-.162.206-.243.068-.081.091-.137.137-.229.046-.092.023-.172-.012-.241-.035-.069-.31-.747-.425-1.023-.111-.269-.224-.233-.31-.237l-.264-.005c-.092 0-.242.035-.368.172-.126.137-.482.47-.482 1.147 0 .677.493 1.332.562 1.424.069.092.97 1.481 2.35 2.077 1.38.596 1.38.397 1.632.373.253-.023.813-.332.928-.653z" />
      </svg>
    </a>
  );
};
