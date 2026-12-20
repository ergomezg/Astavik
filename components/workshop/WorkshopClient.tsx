'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowDown,
  Wrench,
  Sliders,
  Droplets,
  MapPin,
  Clock,
  ShieldCheck,
  User,
  Bike,
  FileText,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { workshopProtocols } from '../../data/catalog';
import { formatCOP } from '../../lib/format';

const DRAFT_STORAGE_KEY = 'astavik_pits_draft';

interface PitsDraft {
  name: string;
  lastname: string;
  phone: string;
  email: string;
  bikeBrand: string;
  bikeModel: string;
  bikeComponents: string;
  protocol: string;
  date: string;
  slot: string;
  notes: string;
}

const INITIAL_DRAFT: PitsDraft = {
  name: '',
  lastname: '',
  phone: '',
  email: '',
  bikeBrand: '',
  bikeModel: '',
  bikeComponents: '',
  protocol: 'Mantenimiento Pro',
  date: '',
  slot: '08:00 - 10:00',
  notes: '',
};

const ALL_SLOTS = [
  { value: '08:00 - 10:00', label: '08:00 - 10:00 AM (Apertura)', saturdayAllowed: true },
  { value: '10:00 - 12:00', label: '10:00 - 12:00 PM (Bloque AM)', saturdayAllowed: true },
  { value: '12:00 - 14:00', label: '12:00 - 02:00 PM (Mediodía)', saturdayAllowed: true },
  { value: '14:00 - 16:00', label: '02:00 - 04:00 PM (Bloque PM)', saturdayAllowed: false },
  { value: '16:00 - 18:00', label: '04:00 - 06:00 PM (Cierre)', saturdayAllowed: false },
];

export const WorkshopClient: React.FC = () => {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<PitsDraft>(INITIAL_DRAFT);
  const [dateError, setDateError] = useState<string | null>(null);
  const [todayIso, setTodayIso] = useState<string>('');
  const [submittedReservation, setSubmittedReservation] = useState<
    (PitsDraft & { code: string }) | null
  >(null);

  const featuredProtocols = useMemo(
    () => workshopProtocols.filter((p) => p.featuredInCards),
    []
  );

  const radioProtocolOptions = useMemo(
    () => [
      ...workshopProtocols.map((p) => ({
        value: p.name,
        label: `${p.name} (${formatCOP(p.priceCOP)})`,
      })),
      { value: 'Revisión General / Otro', label: 'Revisión General / Otro' },
    ],
    []
  );

  // Set local Colombia date (UTC-5) on client to avoid UTC off-by-one and hydration mismatch
  useEffect(() => {
    try {
      const bogotaDate = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Bogota',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date());
      setTodayIso(bogotaDate);
    } catch {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      setTodayIso(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
    }
  }, []);

  // Restore draft from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PitsDraft>;
        setForm((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  // Pre-select protocol from query string if provided and valid
  useEffect(() => {
    const queryService = searchParams.get('servicio');
    if (queryService) {
      const isValid = radioProtocolOptions.some((opt) => opt.value === queryService);
      if (isValid) {
        setForm((prev) => ({ ...prev, protocol: queryService }));
      }
    }
  }, [searchParams, radioProtocolOptions]);

  // Persist draft on changes
  const updateField = <K extends keyof PitsDraft>(field: K, value: PitsDraft[K]) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage unavailable
      }
      return next;
    });
  };

  const isSelectedDateSaturday = useMemo(() => {
    if (!form.date) return false;
    const [y, m, d] = form.date.split('-').map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 6;
  }, [form.date]);

  const availableSlots = useMemo(() => {
    return ALL_SLOTS.filter((s) => (isSelectedDateSaturday ? s.saturdayAllowed : true));
  }, [isSelectedDateSaturday]);

  const validateDate = (dateStr: string): string | null => {
    if (!dateStr) return 'Debes seleccionar una fecha para el ingreso a Pits.';
    const [y, m, d] = dateStr.split('-').map(Number);
    const chosen = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (chosen < today) {
      return 'No es posible agendar fechas pasadas. Selecciona un día hábil futuro.';
    }
    if (chosen.getDay() === 0) {
      return 'Los domingos el Laboratorio permanece cerrado. Horario: Lun-Vie 08:00-18:00 | Sáb 08:00-14:00.';
    }
    return null;
  };

  const handleDateChange = (dateStr: string) => {
    const err = validateDate(dateStr);
    setDateError(err);
    updateField('date', dateStr);

    if (dateStr) {
      const [y, m, d] = dateStr.split('-').map(Number);
      if (new Date(y, m - 1, d).getDay() === 6) {
        const currentSlotObj = ALL_SLOTS.find((s) => s.value === form.slot);
        if (currentSlotObj && !currentSlotObj.saturdayAllowed) {
          updateField('slot', '08:00 - 10:00');
        }
      }
    }
  };

  const selectProtocol = (protocolName: string) => {
    updateField('protocol', protocolName);
    const el = document.getElementById('pits-form-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateDate(form.date);
    if (err) {
      setDateError(err);
      return;
    }

    const code = `PIT-${Date.now().toString().slice(-5)}`;
    setSubmittedReservation({ ...form, code });
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const buildCalendarRange = (res: PitsDraft) => {
    const dateCompact = res.date.replace(/-/g, '');
    const [startRaw, endRaw] = res.slot.split(' - ');
    const startTime = `${(startRaw || '08:00').replace(':', '')}00`;
    const endTime = `${(endRaw || '10:00').replace(':', '')}00`;
    return {
      start: `${dateCompact}T${startTime}`,
      end: `${dateCompact}T${endTime}`,
    };
  };

  const downloadIcs = () => {
    if (!submittedReservation) return;
    const { start, end } = buildCalendarRange(submittedReservation);
    const dtstamp = new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//ASTAVIK Performance Lab//Pits Booking//ES',
      'BEGIN:VEVENT',
      `UID:${submittedReservation.code}@astavik.co`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;TZID=America/Bogota:${start}`,
      `DTEND;TZID=America/Bogota:${end}`,
      `SUMMARY:ASTÄVIK Pits — ${submittedReservation.protocol}`,
      `DESCRIPTION:Bicicleta: ${submittedReservation.bikeBrand} ${submittedReservation.bikeModel}. Código: ${submittedReservation.code}`,
      'LOCATION:HQ ASTÄVIK Bogotá - Cra 15 # 93-60, Local 102',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `astavik-pits-${submittedReservation.code}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const googleCalendarUrl = useMemo(() => {
    if (!submittedReservation) return '#';
    const { start, end } = buildCalendarRange(submittedReservation);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `ASTÄVIK Pits — ${submittedReservation.protocol}`,
      dates: `${start}/${end}`,
      details: `Bicicleta: ${submittedReservation.bikeBrand} ${submittedReservation.bikeModel} | Código: ${submittedReservation.code}`,
      location: 'HQ ASTÄVIK Bogotá, Cra 15 # 93-60, Local 102',
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }, [submittedReservation]);

  const renderProtocolIcon = (icon: 'build' | 'tune' | 'water_drop') => {
    if (icon === 'tune') return <Sliders className="w-7 h-7" />;
    if (icon === 'water_drop') return <Droplets className="w-7 h-7" />;
    return <Wrench className="w-7 h-7" />;
  };

  return (
    <div>
      {/* HERO TALLER */}
      <section className="relative min-h-[420px] sm:min-h-[460px] md:min-h-[520px] flex items-center border-b border-tech-border overflow-hidden bg-void-black">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/taller/taller-hero-mechanic-hands.webp"
            alt="Mantenimiento de Grado Profesional ASTÄVIK"
            width={2560}
            height={1200}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-30 grayscale mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/40" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-24 relative z-10 w-full">
          <div className="max-w-2xl">
            <span className="text-brand-orange text-xs font-bold tracking-widest uppercase font-mono mb-3 sm:mb-4 block">
              LABORATORIO DE PRECISIÓN
            </span>
            <h1 className="text-white font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-[0.95] mb-4 sm:mb-6">
              MANTENIMIENTO
              <br />
              DE GRADO
              <br />
              <span className="text-brand-orange">PROFESIONAL.</span>
            </h1>
            <div className="border-l-2 border-brand-orange pl-4 mb-6 sm:mb-8">
              <p className="text-[#8E9192] text-xs sm:text-sm md:text-base leading-relaxed">
                Donde la ingeniería se encuentra con la obsesión. Nuestro equipo de mecánicos certificados utiliza telemetría avanzada y herramientas de precisión nanométrica para optimizar el rendimiento de tu máquina.
              </p>
            </div>
            <a
              href="#pits-form-section"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-bold text-xs uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-tech transition-transform hover:-translate-y-0.5"
            >
              <span>AGENDAR SERVICIO</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* PROTOCOLOS DE SERVICIO */}
      <section className="py-12 sm:py-16 md:py-20 border-b border-tech-border bg-void-black">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-white font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight">
              PROTOCOLOS DE SERVICIO
            </h2>
            <p className="text-[#8E9192] text-xs sm:text-sm font-mono mt-2">
              Estándares de competición para cada nivel de mantenimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {featuredProtocols.map((protocol) => (
              <article
                key={protocol.id}
                className="bg-surface-low border border-brand-orange/30 hover:border-brand-orange rounded-card p-6 sm:p-8 flex flex-col justify-between transition-colors group"
              >
                <div>
                  <div className="text-brand-orange mb-4 sm:mb-6">
                    {renderProtocolIcon(protocol.icon)}
                  </div>
                  <h3 className="text-white font-display font-bold text-xl sm:text-2xl uppercase mb-2 sm:mb-3 group-hover:text-brand-orange transition-colors">
                    {protocol.name}
                  </h3>
                  <p className="text-[#8E9192] text-xs leading-relaxed mb-6">
                    {protocol.description}
                  </p>
                </div>

                <div className="border-t border-tech-border pt-4 sm:pt-6 flex items-center justify-between gap-3">
                  <span className="text-white font-display font-bold text-lg sm:text-xl tracking-tight">
                    {formatCOP(protocol.priceCOP)}
                  </span>
                  <button
                    type="button"
                    onClick={() => selectProtocol(protocol.name)}
                    className="border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-void-black text-xs font-bold px-4 py-2 min-h-[44px] rounded-tech font-mono transition-colors flex items-center justify-center"
                  >
                    SELECCIONAR
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INGRESO A PITS 2-COLUMN SECTION */}
      <section id="pits-form-section" className="py-14 md:py-24 bg-void-black">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Info Column */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <h2 className="text-white font-display font-black text-4xl md:text-5xl uppercase tracking-tight leading-none mb-6">
                  INGRESO A
                  <br />
                  PITS
                </h2>
                <p className="text-[#8E9192] text-sm leading-relaxed">
                  Completa el formulario con la especificación técnica de tu máquina. Nuestro equipo revisará los datos y confirmará tu slot de servicio en menos de 2 horas hábiles.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-1">
                    HQ ASTÄVIK BOGOTÁ
                  </h3>
                  <p className="text-[#8E9192] text-xs leading-relaxed">
                    Cra 15 # 93-60, Local 102
                    <br />
                    Bogotá, Colombia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-brand-orange mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-1">
                    HORARIO DE OPERACIÓN
                  </h3>
                  <p className="text-[#8E9192] text-xs leading-relaxed font-mono">
                    Lunes a Viernes: 08:00 - 18:00
                    <br />
                    Sábados: 08:00 - 14:00
                  </p>
                </div>
              </div>

              <div className="p-4 bg-surface-low border border-tech-border rounded-tech">
                <div className="flex items-center gap-2 text-brand-orange text-xs font-mono font-bold uppercase mb-1">
                  <ShieldCheck className="w-4 h-4" /> CONFIRMACIÓN TÉCNICA RÁPIDA
                </div>
                <p className="text-[#8E9192] text-xs leading-relaxed">
                  Revisión preliminar y respuesta en menos de 2 horas hábiles por WhatsApp o email con diagnóstico estimado.
                </p>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-8">
              <div className="bg-surface-low border border-tech-border rounded-card p-6 md:p-10">
                <div className="border-b border-tech-border pb-4 mb-8 flex justify-between items-center flex-wrap gap-4">
                  <span className="text-brand-orange text-xs font-mono border border-brand-orange/40 px-3 py-1 rounded-tech">
                    AUTOGUARDADO ACTIVO
                  </span>
                  <span className="text-[#8E9192] text-xs font-mono">
                    * PAGO EN TALLER FÍSICO TRAS INSPECCIÓN
                  </span>
                </div>

                {submittedReservation ? (
                  <div className="p-6 bg-surface-dim border border-brand-orange rounded-tech text-center animate-fadeIn">
                    <CheckCircle2 className="w-14 h-14 text-brand-orange mx-auto mb-3" />
                    <h3 className="text-white font-display font-bold text-2xl uppercase mb-2">
                      SLOT RESERVADO EN PITS
                    </h3>
                    <p className="text-[#8E9192] text-sm mb-5">
                      Hemos reservado tu cupo técnico en HQ Bogotá. Confirmación técnica estimada en &lt; 2h hábiles.
                    </p>

                    <div className="text-xs font-mono text-white bg-surface-low border border-tech-border p-4 rounded-tech mb-6 max-w-md mx-auto text-left space-y-1.5">
                      <p>
                        <span className="text-[#8E9192]">CÓDIGO:</span>{' '}
                        <strong className="text-brand-orange">{submittedReservation.code}</strong>
                      </p>
                      <p>
                        <span className="text-[#8E9192]">CICLISTA:</span>{' '}
                        {submittedReservation.name} {submittedReservation.lastname}
                      </p>
                      <p>
                        <span className="text-[#8E9192]">MÁQUINA:</span>{' '}
                        {submittedReservation.bikeBrand} {submittedReservation.bikeModel}
                      </p>
                      <p>
                        <span className="text-[#8E9192]">PROTOCOLO:</span>{' '}
                        {submittedReservation.protocol}
                      </p>
                      <p>
                        <span className="text-[#8E9192]">FECHA &amp; TURNO:</span>{' '}
                        {submittedReservation.date} · {submittedReservation.slot}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-4 flex-wrap">
                      <button
                        type="button"
                        onClick={downloadIcs}
                        className="bg-brand-orange text-void-black text-xs font-bold uppercase font-mono px-5 py-3 min-h-[44px] rounded-tech flex items-center gap-2 hover:bg-brand-orange-hover"
                      >
                        <Download className="w-4 h-4" />
                        <span>CALENDARIO (.ICS)</span>
                      </button>
                      <a
                        href={googleCalendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-tech-border text-white hover:text-brand-orange hover:border-brand-orange text-xs font-bold uppercase font-mono px-5 py-3 min-h-[44px] rounded-tech transition-colors inline-flex items-center"
                      >
                        GOOGLE CALENDAR
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedReservation(null);
                        setForm(INITIAL_DRAFT);
                      }}
                      className="text-xs text-[#8E9192] hover:text-white underline font-mono block mt-6 mx-auto min-h-[44px]"
                    >
                      Agendar otra máquina en Pits
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Subsection 1: Datos del Ciclista */}
                    <div>
                      <div className="flex items-center gap-2 text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
                        <User className="w-4 h-4 text-brand-orange" /> DATOS DEL CICLISTA
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="pits-name" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Nombre *
                          </label>
                          <input
                            id="pits-name"
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => updateField('name', e.target.value)}
                            placeholder="Ej. Egan"
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="pits-lastname" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Apellidos *
                          </label>
                          <input
                            id="pits-lastname"
                            type="text"
                            required
                            value={form.lastname}
                            onChange={(e) => updateField('lastname', e.target.value)}
                            placeholder="Ej. Bernal"
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="pits-phone" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Teléfono *
                          </label>
                          <input
                            id="pits-phone"
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            placeholder="+57 300 000 0000"
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="pits-email" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Correo Electrónico *
                          </label>
                          <input
                            id="pits-email"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="correo@ejemplo.com"
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Subsection 2: Especificaciones de la Máquina */}
                    <div className="border-t border-tech-border pt-6">
                      <div className="flex items-center gap-2 text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
                        <Bike className="w-4 h-4 text-brand-orange" /> ESPECIFICACIONES DE LA MÁQUINA
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="pits-brand" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Marca *
                          </label>
                          <input
                            id="pits-brand"
                            type="text"
                            required
                            value={form.bikeBrand}
                            onChange={(e) => updateField('bikeBrand', e.target.value)}
                            placeholder="Ej. ASTÄVIK, Pinarello, Specialized"
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="pits-model" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Modelo &amp; Año *
                          </label>
                          <input
                            id="pits-model"
                            type="text"
                            required
                            value={form.bikeModel}
                            onChange={(e) => updateField('bikeModel', e.target.value)}
                            placeholder="Ej. Carbon Pro 2025"
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="pits-components" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                          Grupo / Componentes Principales
                        </label>
                        <input
                          id="pits-components"
                          type="text"
                          value={form.bikeComponents}
                          onChange={(e) => updateField('bikeComponents', e.target.value)}
                          placeholder="Ej. Shimano Dura-Ace Di2 12v, SRAM Red eTap AXS"
                          className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                        />
                      </div>
                    </div>

                    {/* Subsection 3: Detalles del Servicio */}
                    <div className="border-t border-tech-border pt-6">
                      <div className="flex items-center gap-2 text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
                        <FileText className="w-4 h-4 text-brand-orange" /> DETALLES DEL SERVICIO
                      </div>

                      <fieldset className="mb-6">
                        <legend className="block text-xs font-mono text-[#8E9192] uppercase mb-3">
                          Tipo de Servicio Preferido *
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {radioProtocolOptions.map((opt) => (
                            <label
                              key={opt.value}
                              className={`flex items-center gap-3 bg-surface-dim border p-3.5 min-h-[48px] rounded-tech cursor-pointer transition-colors ${
                                form.protocol === opt.value
                                  ? 'border-brand-orange bg-brand-orange/5'
                                  : 'border-tech-border hover:border-brand-orange/60'
                              }`}
                            >
                              <input
                                type="radio"
                                name="pit-service-radio"
                                value={opt.value}
                                checked={form.protocol === opt.value}
                                onChange={() => updateField('protocol', opt.value)}
                                className="accent-[#FF4D00]"
                              />
                              <span className="text-white text-xs font-medium">{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      {/* Date & Slot */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label htmlFor="pits-date" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Fecha Deseada *
                          </label>
                          <input
                            id="pits-date"
                            type="date"
                            min={todayIso || undefined}
                            required
                            value={form.date}
                            onChange={(e) => handleDateChange(e.target.value)}
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          />
                          {dateError && (
                            <p className="text-brand-orange text-[11px] font-mono mt-1.5">
                              {dateError}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="pits-slot" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                            Turno / Franja Horaria *
                          </label>
                          <select
                            id="pits-slot"
                            value={form.slot}
                            onChange={(e) => updateField('slot', e.target.value)}
                            className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 min-h-[44px] text-white text-base md:text-sm focus:border-brand-orange outline-none"
                          >
                            {availableSlots.map((slot) => (
                              <option key={slot.value} value={slot.value}>
                                {slot.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="pits-notes" className="block text-xs font-mono text-[#8E9192] uppercase mb-1.5">
                          Detalles de la revisión o síntomas
                        </label>
                        <textarea
                          id="pits-notes"
                          rows={3}
                          value={form.notes}
                          onChange={(e) => updateField('notes', e.target.value)}
                          placeholder="Describe cualquier ruido anómalo, salto de cadena, o ajuste específico requerido..."
                          className="w-full bg-surface-dim border border-tech-border rounded-tech px-4 py-3 text-white text-base md:text-sm focus:border-brand-orange outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex items-center justify-end">
                      <button
                        type="submit"
                        className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-void-black font-display font-bold uppercase tracking-widest px-10 py-4 min-h-[48px] rounded-tech transition-transform hover:-translate-y-0.5"
                      >
                        SOLICITAR SLOT DE TALLER
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
