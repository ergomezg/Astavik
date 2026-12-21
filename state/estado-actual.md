# Estado Actual del Proyecto Astāvik Performance Lab

**Última actualización:** 2026-12-20  
**Fase:** Fase 1 Completada + Remediación QA Integral + HeroHeader Parallax Multicapa 3D

---

## 1. Completado (Done)
- [x] **PRD del MVP:** Definido en [PRD_Astavik_Performance_Lab_MVP.md](file:///d:/DOCUMENTOS/BIKE%20WEB_APP/astavik/PRD_Astavik_Performance_Lab_MVP.md).
- [x] **Sistema de Diseño (Design Tokens):** Documentado en [DESIGN.md](file:///d:/DOCUMENTOS/BIKE%20WEB_APP/astavik/DESIGN.md) y [decisions/design.md](file:///d:/DOCUMENTOS/BIKE%20WEB_APP/astavik/decisions/design.md).
- [x] **Arquitectura de Tokens & Global Layout (Fase 1):** Configuración de paleta Tailwind (`#0A0A0A` Void Black, `#FF4D00` Vibrant Orange), tipografías Montserrat e Inter, header sticky con glassmorphism, footer técnico y widget flotante de WhatsApp.
- [x] **Catálogo (PLPs) & Selector Antropométrico (PDP - Fase 2):** Vistas para Bicicletas (Ruta, Gravel, Montaña con *XC Elite* y *Enduro Pro*), Equipamiento de Precisión e Indumentaria Técnica (con chips de talla y targets $\ge 44\text{ px}$). PDP dinámico con ratio antropométrico real ($\text{entrepierna}/\text{estatura}$) y anulación manual de talla.
- [x] **Alineación Milimétrica con Mockups Desktop (Fases 1 y 2):**
  - *Bicicletas:* Copys oficiales, 24 artículos, subtítulo de ingeniería de cuadros en "El Núcleo", card 4 renombrada a *Astāvik Aeter Chrono Carbon* ($22.480.000 COP).
  - *Equipamiento:* Tabs completas (Electrónica, Componentes, Taller, Transporte, Hidratación, Equipamiento Personal) y cabecera de telemetría.
  - *Indumentaria:* 5 tabs completas, cabecera de capas y catálogo expandido a 9 prendas con nombres específicos (*Guantes Aero Pro*, *Pantalón Enduro Technical*, *Jersey Manga Larga Radikal Red*, etc.) en COP.
  - *Taller ("Ingreso a Pits"):* Hero brutalista, 3 protocolos con precios ($250k, $180k, $90k COP), layout 2 columnas con horario estricto del PRD (`Lun-Vie: 08:00 - 18:00 | Sáb: 08:00 - 14:00`), radio buttons sincronizados, generador `.ics` y GCal.
  - *Search Overlay:* Reestructurado a pantalla completa según mockup desktop (Trending searches con flecha, categorías chips, 2 cards visuales destacadas `PRO SERIES` y `OFF-ROAD`, y búsqueda reactiva con navegación por flechas).
  - *Login Modal:* Reestructurado según mockup desktop (isotipo central, *VELOCITY AND PRECISION*, inputs con icono de correo/candado, toggle de visibilidad de contraseña y alternador Login/Registro).
  - *Sincronización JS:* `searchIndex` y `bikesDatabase` sincronizados con los 24 ítems y servicios.
- [x] **Fase 3: Integración de Assets Locales Optimizados:** 100% de eliminación de URLs remotas (0 Unsplash). Sustitución por 36 imágenes locales en `assets/images/` con dimensiones intrínsecas explícitas (`width`/`height`), clases `aspect-[...]` para blindaje anti-CLS ($\text{CLS} \le 0.05$), `loading="eager"` + `fetchpriority="high"` en Hero LCP y `loading="lazy"` + `decoding="async"` en todo el catálogo.
- [x] **Fase 4: Verificación Final de Accesibilidad (WCAG AA) & Marca:** 0 botones sin nombre accesible (135/135 validados), balance perfecto de etiquetas HTML (360 divs, 12 secciones, 135 botones), validación sintáctica JS (49.3KB comprobados con Node.js v24 sin errores), e integración de la iconografía oficial de marca `assets/images/brand/astavik-symbol.svg` en Header, Auth Modal y Footer.
- [x] **Persistencia y Resiliencia en Cliente:** Formulario de Pits con autoguardado en `localStorage`, validaciones biomecánicas, carrito persistente y Guest Checkout sin `alert()`.
- [x] **Pipeline de Dependencias & Build Local:** Inicialización de `package.json`, blindaje con `.gitignore`, integración de Vite, compilación local de Tailwind CSS minificado (`assets/css/style.css` de 34KB) eliminando FOUC, iconografía Lucide y tests unitarios biomecánicos con Vitest.
- [x] **Ajustes Visuales y Cohesión de Marca ASTÄVIK (2026-09-28):** Unificación 100% del naming a `ASTÄVIK`, reducción de gap en logotipo (`gap-2`), eliminación de padding `p-4` (`p-0`) en los 22 contenedores de cards de producto sobre base `#141313`, remoción del atajo de teclado en header, Hero con "NADA" en blanco (`#FFFFFF`) y overlay con opacidad reducida en un 15%, y Footer actualizado con manifiesto estricto y sin icono de X/Twitter.
- [x] **Estandarización Canónica de Cards de Producto y Assets (2026-09-29):** Estandarización de las 22 cards de producto a `relative w-full aspect-[3/2] bg-surface-dim rounded-tech overflow-hidden mb-4 p-4 flex items-center justify-center` con `width="1200" height="800"` y `object-contain object-center`; re-procesamiento Lanczos con Python PIL de los 18 archivos WebP de catálogo en disco a exactamente 1200x800 px (3:2) centrados sobre `#141313`, eliminando desalineaciones y saltos visuales en el grid.
- [x] **Adaptación Responsive Mobile-First Integral (2026-09-30):**
  - *Layout Global & Anti-Overflow:* `overflow-x: hidden` a nivel de `html` y `body`, touch targets mínimos de $\ge 44\times 44\text{ px}$ en el 100% de elementos interactivos (145/145 botones validados con nombres accesibles).
  - *Navegación Móvil Inmersiva:* Overlay editorial a pantalla completa (`#mobile-nav`) en `#0A0A0A`/98 con desenfoque `backdrop-blur-2xl`, enlaces de tipografía masiva (`[ 01 // INICIO ]` a `[ 05 // TALLER (PITS) ]`), botón destacado de acceso a cuenta y metadatos de sede central; header adaptativo que oculta texto de sesión y conserva búsqueda, carrito y disparador táctil.
  - *Hero Header & Tipografía Fluida:* Escala tipográfica fluida (`text-5xl sm:text-7xl md:text-8xl lg:text-[11vw]`) sin saltos antiestéticos, proporción de contenedor y overlay balanceados, y CTA de ancho completo en móvil.
  - *Catálogos Responsive (PLPs):* Grids adaptativos (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6`) para Bicicletas, Equipamiento e Indumentaria, conservando estrictamente el ratio 3:2 (`aspect-[3/2]`) y contenedor `#141313`.
  - *Bottom Sheet de Filtros (Móvil):* Componente `#filter-bottom-sheet` colapsable con indicador drag, selección táctil de disciplina, selector de precio y orden sincronizados bi-direccionalmente con la barra desktop.
  - *PDP, Taller y Footer:* Selector antropométrico y sliders con ergonomía táctil en móvil; formulario de taller con inputs `min-h-[44px]` y tipografía $\ge 16\text{ px}$ para prevenir auto-zoom en iOS Safari; footer reorganizado en grid `grid-cols-1 sm:grid-cols-2 md:grid-cols-4`.
  - *Sincronización Multi-Entry:* Paridad absoluta entre `index.html` y `code.html`, compilación exitosa de Tailwind minificado (`assets/css/style.css` de 35KB) y build Vite en 790ms.
- [x] **Calibración Focal Responsiva del Hero Header (2026-10-01):** Configuración de escala de punto focal fluido (`object-[70%_center] sm:object-[65%_center] lg:object-center`) en `index.html` y `code.html` para centrar al ciclista en resoluciones móviles/verticales sin recortes indeseados, conservando la legibilidad del titular brutalista y el ratio de contraste WCAG AA.
- [x] **Página de Detalle de Producto (PDP) Dinámica para Bicicletas (2026-10-01):**
  - Implementación en Next.js 16 (App Router, React 19, TypeScript) bajo la ruta dinámica `app/bicicletas/[slug]/page.tsx` con generación estática `generateStaticParams`.
  - Galería dual con Desktop Viewer v3.4 (overlay 4K, telemetría de peso/grupo, 360° spin, inspección 120 puntos y 4 selectores técnicos) y carrusel móvil táctil con peek del 15% de la siguiente foto sin paginación invasiva.
  - Visor modal a pantalla completa con soporte multitáctil nativo para gestos de *pinch-to-zoom* hasta 3.5x y paneo de alta precisión.
  - Buy box completo: serie 014/100, precio oficial `$18.500.000 COP`, selector reactivo de tallas con estado `EN STOCK`, recomendación antropométrica y botones de compra (Wompi) y carrito persistente (Zustand + `localStorage`).
  - Sección *"ARQUITECTURA DE CUADRO & GEOMETRÍA"* con Blueprint 2D vectorial interactivo y tabla CAD de medidas reactiva a la talla seleccionada.
  - Sección *"MATRIZ DE COMPONENTES"* con 6 fichas técnicas de fábrica y peso verificado de 6.82 KG.
  - Paridad y sincronización total en `code.html` e `index.html`.
  - Verificación empírica completa: 9/9 tests en Vitest superados, `npm run build` en 967ms y `npm run next:build` en 1.6s con respuesta 200 OK en ruta SSR/SSG.
- [x] **Verificación Empírica General:** Comprobación de dimensiones físicas de assets (100% en 1200x800), suite de tests unitarios superada (9/9 en Vitest), build de producción Vite exitoso en 967ms, build Next.js App Router exitoso en 1.6s y formateo COP unificado en el 100% de los precios.
- [x] **Blindaje de Suite de Testing & Saneamiento Git (2026-11-26):** Cancelación del revert residual en git; integración de mock de almacenamiento en memoria para Vitest con importación dinámica de `useCartStore`, eliminando el 100% de advertencias en consola y verificando asertivamente la persistencia real del carrito en `localStorage` (9/9 tests superados en 1.38s).
- [x] **Fase 1: Unificación de Arquitectura y Enrutamiento Canónico en Next.js 16 (2026-12-07):**
  - Consolidación de Next.js App Router como motor único de producción (`package.json`, `vercel.json` con `framework: nextjs`, `tailwind.config.js`), eliminando la maqueta SPA duplicada (`index.html`, `code.html`, `vite.config.js`).
  - Única fuente de verdad de datos en `data/bike-products.ts` (8 bicicletas completas con soporte de slugs canónicos + aliases legacy) y `data/catalog.ts` (3 equipos, 9 prendas, 4 protocolos de taller y buscador global sincronizado de 24 ítems).
  - Shell global en `components/layout/SiteShell.tsx` con `HeaderNavbar`, `FooterTechnical`, `MobileNavOverlay`, `SearchOverlayModal`, `AuthModal`, `CartDrawer`, `WompiCheckoutModal` (carrito completo + preservación ante `DECLINED`), `WhatsAppWidget` y `ToastNotification` (cero `alert()`).
  - Rutas canónicas activas y prerenderizadas (15/15 SSG/Static): `/`, `/bicicletas`, `/bicicletas/[slug]` (8 modelos), `/equipamiento`, `/indumentaria` y `/taller` (con autoguardado en `localStorage`, validación de domingos/fechas pasadas/horarios sábado, `.ics` y GCal).
  - Verificación empírica: 14/14 pruebas en Vitest (`tests/catalog.test.js`, `tests/pdp.test.js`, `tests/biomechanics.test.js`), `npm run build` exitoso (TypeScript + 15/15 páginas estáticas) y respuesta HTTP 200 OK en todas las rutas.
- [x] **Pulido Post-Revisión QA en Navegador (2026-12-10):** Unificación del grupo oficial de *ASTÄVIK Carbon Pro* a `DURA-ACE DI2 12S` (visor + badge `R9270` + Matriz de Componentes), estandarización 100% de la grafía de marca a `ASTÄVIK` (diéresis `Ä`), actualización de `calculateBiomechSize` a índice ponderado real (60% entrepierna + 40% estatura) validando `(184, 82) -> L`, y blindaje defensivo de `ProductGallery` contra URLs vacías.
- [x] **Auditoría QA Completa & Remediación en 4 Fases (2026-12-15):**
  - *Lógica, Stores & Visor:* Bloqueo real de tallas agotadas (`inStock: false` → `disabled` + `AGOTADO` + auto-fallback), `partialize` en `useCartStore` y `useBiomechanicsStore` (evitando reapertura de modales tras recarga) e inmutabilidad en `addItem`; listener `wheel` no-pasivo + tecla `Escape` + material dinámico en `PinchZoomModal`; limpieza de `setInterval` en `ProductGallery`.
  - *Buscador, Catálogos, Taller y 404:* Normalización Unicode `NFD` (`normalizeSearchText`) y 100% español en `SearchOverlayModal`; radio buttons dinámicos desde `workshopProtocols`, fecha local `America/Bogota` y `DTSTAMP`/`TZID` en `.ics` en `WorkshopClient`; títulos dinámicos, corrección `"EQUIPAMIENTO PERSONAL"`, `flex-wrap`, badge `PRÓXIMAMENTE` + CTA WhatsApp en `EquipmentCatalogClient`; descarga real de ficha técnica CAD (`.txt`) en `FrameArchitectureSection`; página 404 personalizada (`app/not-found.tsx`).
  - *Accesibilidad, Modales y Checkout:* Hook `hooks/useModalBehavior.ts` (`Escape`, scroll-lock y click en backdrop), `htmlFor`/`id` en formularios, targets táctiles $\ge 44\text{ px}$ en carrito/auth/PDP, reposicionamiento de `ToastNotification`, margen inferior seguro en `FooterTechnical`, jerarquía semántica de headings, inputs controlados + botón `"Simular rechazo bancario (Sandbox DECLINED)"` en `WompiCheckoutModal`.
  - *Rendimiento & Higiene:* Reemplazo del NTFS Junction `public/assets` por carpeta física única, recomprensión WebP de `14.31 MB → 2.31 MB` (Hero `5.65 MB → 290 KB`), migración de Google Fonts a `next/font/google`, parametrización `NEXT_PUBLIC_*` (`lib/config.ts`), limpieza de `package.json` y archivos residuales (`dist/`, `src/`, `screen.png`, `mapa_visual_astavik.html`).
  - *Verificación Empírica:* `15/15` tests Vitest, `tsc --noEmit` (0 errores), `npm run build` (`15/15` rutas SSG/Static) y validación HTTP/SSR de todas las rutas + 404 personalizado.
- [x] **Componente `HeroHeader.tsx` con Parallax Multicapa + Tilt 3D (2026-12-20):**
  - 4 capas WebP en `public/images/hero/` (`layer-bg.webp`, `layer-mid-back.webp`, `layer-mid-front.webp` sin los 8 píxeles huérfanos en transparencia, `layer-fg.webp`), preservando el asset legacy en `public/assets/images/hero/`.
  - Contrato editable y tipado `HeroHeaderProps` / `DEFAULT_HERO_PROPS` en `data/hero.ts` y utilidades puras en `lib/hero-parallax.ts` (`lerp: 0.07`, `maxTiltDeg: 2.5`, recorrido de scroll acotado anti-bordes y soporte para `pointer: fine` / `prefers-reduced-motion`).
  - `components/home/HeroHeader.tsx` integrado en `app/page.tsx` con `isolate`, `perspective: 1200px`, bleed `-inset-12` + `scale-[1.12]`, sin capas globales de gradiente (por solicitud del usuario) y texto HTML editable/seleccionable en `z-50` (configurable `35 | 50`).
  - Corrección global de `overflow-x: clip` en `app/globals.css` para restaurar `position: sticky` de `HeaderNavbar` sin romper el bloqueo de overflow horizontal.
  - Verificación empírica: `23/23` tests Vitest (`tests/hero-parallax.test.js` incluido), `tsc --noEmit` (0 errores), `npm run build` (`15/15` rutas) y QA visual en navegador Desktop (`1440×900`, scroll `300px`/`600px`, `mousemove`/`mouseleave`) y Móvil (`390×844`, 0 overflow).


---

## 2. Pendientes Inmediatos (To-Do)
- [ ] **Fase 2 — Conexión Transaccional Wompi Real:** Variables de entorno, widget oficial y API Route de webhook en Next.js para verificación criptográfica.
- [ ] **Fase 3 — Backend & Persistencia Centralizada:** Base de datos en la nube (Supabase/PostgreSQL) para citas de taller sin solapamiento e inventario real.
- [ ] **Fase 4 — Pruebas E2E (Playwright):** Automatización de compra, calculadora biomecánica y agendamiento de taller.

---

## 3. Blockers y Riesgos Activos
- **Ninguno actualmente.** La aplicación es 100% autónoma en assets locales, navegable, accesible, resiliente ante fallos de red o errores de pago y fiel a la identidad de marca.
