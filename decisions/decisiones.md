# Bitácora de Decisiones Arquitectónicas y Técnicas

## Registro de Decisiones

### [2026-09-16] Arquitectura Base E-Commerce & Taller Astāvik
- **Contexto:** Definición del MVP para Astāvik Performance Lab en el mercado colombiano (COP).
- **Decisión:** 
  1. Integración con pasarela Wompi para transacciones locales en COP.
  2. Implementación de *Guest Checkout* para minimizar la tasa de abandono.
  3. Sistema de agendamiento de taller ("Ingreso a Pits") con formulario en cliente y confirmación técnica en < 2h.
- **Razonamiento:** Optimizar la conversión inicial reduciendo fricción de registro y ofreciendo respaldo técnico local.

### [2026-09-16] Stack Visual y Prototipado Brutalista (code.html)
- **Contexto:** Definición del lenguaje de diseño en la web.
- **Decisión:** Interfaz oscura (*Void Black* `#0a0a0a`), tipografía masiva (Montserrat/Outfit) y grillas de alto contraste con Tailwind CSS.
- **Razonamiento:** Transmitir la estética militar/editorial de alta precisión técnica ("Elite o Nada").

### [2026-09-16] Sistema de Memoria Persistente y Optimización de Contexto
- **Contexto:** Prevenir la pérdida de información entre sesiones y reducir la sobrecarga del context window.
- **Decisión:** Implementar arquitectura de archivos con `AGENTS.md` (entrada central), `reglas.md` (líneas rojas), `decisions/`, `state/`, `gotchas/`, `logs/` y la skill `skills/actualizar-contexto.md`.
- **Razonamiento:** Mantener la memoria viva en el repositorio sin saturar los prompts en cada interacción.

### [2026-09-17] Sincronización del Historial del Navegador y Enrutamiento SPA
- **Contexto:** En el prototipo SPA, el usuario presionaba el botón "Atrás" del navegador y salía del sitio web en lugar de volver a la vista anterior, violando la Ley de Jakob y la Heurística H3 de Nielsen.
- **Decisión:** Integrar `history.pushState` y escuchar el evento `popstate` asociando el nombre de vista a `#hash` (`#bicicletas`, `#pdp`, `#taller`).
- **Razonamiento:** Garantiza el comportamiento natural del navegador sin introducir librerías de enrutamiento pesadas ni requerir configuración de servidor.

### [2026-09-17] Modelo Antropométrico Biomecánico en PDP
- **Contexto:** El calculador de tallas utilizaba únicamente la estatura ignorando la entrepierna (`inseam`), lo que violaba la Heurística H2 (Correspondencia con el mundo real) para ciclistas de alto rendimiento.
- **Decisión:** Calcular el ratio extremidad/estatura ($\text{entrepierna}/\text{estatura}$). Si es $> 0.48$, diagnosticar postura *Endurance / Gran Fondo* (tronco corto, extremidad larga); si es $\le 0.48$, diagnosticar postura *Aero / Agresiva*. Además, se incorporaron píldoras de anulación manual de talla.
- **Razonamiento:** Ofrece asesoría de precisión técnica acorde a la identidad de Astāvik Performance Lab, respetando a la vez el control del usuario.

### [2026-09-17] Resiliencia de Checkout y Erradicación de Alertas Nativas
- **Contexto:** El checkout simulado utilizaba llamadas a `alert()` de JavaScript, bloqueando el hilo de ejecución e interrumpiendo la experiencia brutalista; adicionalmente, vaciaba el carrito antes de recibir la confirmación de pago.
- **Decisión:** Sustituir los diálogos por un modal de 3 pasos integrado al sistema de diseño; el carrito se mantiene en `localStorage` y solo se elimina cuando la pasarela confirma el estado `APPROVED`. En estados `DECLINED` o `ERROR`, se muestra un desglose detallado preservando los artículos.
- **Razonamiento:** Maximiza la tasa de conversión, previene la pérdida accidental de selecciones del comprador y eleva el cumplimiento WCAG AA.

### [2026-09-17] Alineación Milimétrica con Mockups Desktop y Congelamiento de Contenido
- **Contexto:** Se contrastó `code.html` contra los 7 mockups de diseño desktop (`Astävik - Home.png`, `Bicicletas`, `Equipamiento`, `Indumentaria`, `Taller`, `Search Overlay`, `Login Modal`) y el PRD, identificando discrepancias de horario, solapamiento de textos en mockups y enriquecimiento del catálogo.
- **Decisión:**
  1. *Horario Taller:* Fijado según PRD (`Lunes a Viernes 08:00 - 18:00 | Sábados 08:00 - 14:00`) con validación de fechas pasadas y domingos.
  2. *Card 4 de Bicicletas:* Corregido el solapamiento del mockup a *Astāvik Aeter Chrono Carbon* ($22.480.000 COP).
  3. *Títulos de Indumentaria:* Catálogo extendido a los 9 artículos con nombres específicos (*Guantes Aero Pro*, *Pantalón Enduro Technical*, *Jersey Manga Larga Radikal Red*, etc.).
  4. *Subtítulo de El Núcleo en Bicicletas:* Sustituido por copy de ingeniería (*"Geometría de competición, máxima rigidez torsional y transferencia de potencia pura."*).
  5. *Modales Globales:* Search Overlay maquetado con estado por defecto (Trending + Categorías + 2 Cards visuales con badges `PRO SERIES` y `OFF-ROAD`) y estado activo de búsqueda instantánea con flechas de teclado; Login Modal maquetado con isotipo centrado de fuego, subtítulo *VELOCITY AND PRECISION*, inputs con iconos y toggle de visibilidad de contraseña.
- **Razonamiento:** Consistencia técnica, fidelidad visual absoluta y zero hallucination.

### [2026-09-17] Pipeline de Build Local y Suite de Testing para el MVP
- **Contexto:** El prototipo dependía exclusivamente de Tailwind Play CDN en el navegador (generando penalización de LCP y FOUC), carecía de `package.json`, `.gitignore`, linter y suite de tests.
- **Decisión:** 
  1. Inicializar `package.json` con Vite y Tailwind CLI v3 local + PostCSS + Autoprefixer.
  2. Compilar los estilos a `assets/css/style.css` (34KB minificado, 6.95KB gzipped), enlazándolo en `code.html`.
  3. Integrar Vitest con tests unitarios para la lógica biomecánica antropométrica.
  4. Blindar el repositorio con `.gitignore`.
- **Razonamiento:** Resuelve la deuda técnica de rendimiento y prepara el terreno para automatización y CI/CD sin comprometer la estabilidad visual del MVP.

### [2026-09-27] Migración Total a Assets Locales WebP & Blindaje Anti-CLS (Fases 3 y 4)
- **Contexto:** La maqueta utilizaba 21 URLs remotas de Unsplash propensas a roturas de red, latencia e inestabilidad acumulada del diseño (Cumulative Layout Shift, CLS).
- **Decisión:** 
  1. Sustituir el 100% de imágenes por assets locales optimizados en `assets/images/{brand,hero,bikes,equipment,apparel,taller,pdp,search,auth,athletes}/`.
  2. Asignar atributos nativos obligatorios `width` y `height`, combinados con clases utilitarias de relación de aspecto (`aspect-[3/2]`, `aspect-[16/10]`, `aspect-[4/3]`, `aspect-square`) para garantizar $\text{CLS} \le 0.05$.
  3. Configurar estrategia de carga diferenciada: `loading="eager"` con `fetchpriority="high"` exclusivamente para el recurso LCP del Hero (`hero-cyclist-poc-forest.webp`), y `loading="lazy"` + `decoding="async"` para todas las imágenes restantes fuera del viewport inicial.
  4. Incorporar la iconografía vectorial oficial (`astavik-symbol.svg`) en Header, Modal de Autenticación y Footer, prescindiendo de SVGs genéricos.
- **Razonamiento:** Garantiza soberanía absoluta de recursos, navegación sin dependencia de redes externas, Core Web Vitals óptimos y fidelidad de marca al 100%.

### [2026-09-28] Ajustes Visuales de Marca ASTÄVIK, Cards de Producto y Hero/Footer UI
- **Contexto:** Refinamiento estético y ortotipográfico de la interfaz web para alcanzar máxima cohesión de marca y limpieza visual.
- **Decisión:**
  1. *Naming unificado:* Estandarización de todas las instancias del nombre de marca a `ASTÄVIK` (con diéresis `Ä`), en `<title>`, Header, Footer, Cards, repositorios JS (`bikesDatabase`, `searchIndex`), feedback y alts.
  2. *Lockup de Logotipo:* Reducción de espaciado de `gap-3` a `gap-2` entre el isotipo vectorial y la tipografía en Header, Search Modal y Footer para una silueta más densa y compacta.
  3. *Cards de Producto:* Eliminación de padding `p-4` (`p-0`) en los 22 contenedores de fotos de producto con base `#141313` (`bg-surface-dim`) para que la imagen aproveche el 100% del área visible sin alterar `object-contain` que protege las ruedas y manillar contra recortes indeseados.
  4. *Header:* Eliminación del shortcut badge visual `⌘K` del botón de búsqueda y limpieza de labels.
  5. *Hero Header:* Resaltado del titular brutalista aplicando `#FFFFFF` exclusivamente a la palabra `"NADA"` (`ELITE O<br><span class="text-white">NADA</span>.`), manteniendo el punto en naranja de marca. Reducción neta del 15% en la opacidad del overlay oscuro (`opacity-85` en gradientes y aumento a `opacity-55` en la fotografía subyacente).
  6. *Footer:* Actualización del manifiesto a `"BICICLETAS Y EQUIPAMIENTO DE ALTO RENDIMIENTO.<br>PARA CICLISTAS QUE NO ACEPTAN CONCESIONES"`, y remoción definitiva del enlace de "X / TWITTER" en el bloque social.
- **Razonamiento:** Eleva la cohesión estética con `DESIGN.md`, mejora el impacto visual del Hero y garantiza que el catálogo de bicicletas se visualice sin bordes residuales ni recortes mecánicos.

### [2026-09-29] Estandarización Canónica de Cards de Producto y Assets a 1200x800 px (3:2)
- **Contexto:** Las cards de producto a través de Home, Bicicletas, Equipamiento e Indumentaria presentaban alturas fijas dispares (`h-56` vs `h-64` vs `h-72`) y mezclas de aspect ratios (`14:9`, `4:3`, `16:10`, `3:2`), produciendo saltos visuales en el grid y falta de alineación entre tarjetas adyacentes.
- **Decisión:**
  1. *Estandarización de Contenedores:* Sustitución de alturas fijas por contenedores con relación de aspecto fluida bloqueada a 3:2 (`relative w-full aspect-[3/2] bg-surface-dim rounded-tech overflow-hidden mb-4 p-4 flex items-center justify-center`), unificando el fondo a `#141313` y asegurando padding perimetral de protección.
  2. *Estandarización de Imágenes en DOM:* Todas las 22 etiquetas `<img>` de catálogo configuradas con `width="1200" height="800" loading="lazy" decoding="async" class="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"`, asegurando cero CLS y microinteracción uniforme al hover.
  3. *Procesamiento y Normalización Física de Assets:* Estandarización de los 18 archivos WebP de catálogo en disco a exactamente 1200x800 px (3:2) con padding centrado sobre fondo `#141313` y remuestreo Lanczos de alta fidelidad, evitando cortes de componentes periféricos (ruedas, diales, tirantes).
- **Razonamiento:** Erradica desalineaciones en cualquier breakpoint, cohesiona matemáticamente todas las categorías de producto y asegura máxima nitidez y rendimiento de carga.

### [2026-09-30] Configuración Canónica de Producción para Vercel y Vite SPA
- **Contexto:** Se detectó error 404 (NOT_FOUND) al desplegar la aplicación en Vercel. La compilación dependía de `code.html` como punto de entrada, produciendo únicamente `dist/code.html` en vez de `dist/index.html`, y el proyecto carecía de reglas de reescritura para rutas SPA.
- **Decisión:**
  1. *Punto de Entrada Canónico:* Creación de `index.html` en la raíz del proyecto (conservando `code.html` para trazabilidad y compatibilidad hacia atrás).
  2. *Auditoría de Vite:* Configuración explícita de `base: '/'`, `build.outDir: 'dist'` y soporte multientrada en `rollupOptions.input` (`main: './index.html'` y `code: './code.html'`) en `vite.config.js`.
  3. *Reglas SPA en Vercel:* Creación de `vercel.json` con la regla canónica de reescritura SPA: `{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}`.
- **Razonamiento:** Garantiza que Vercel sirva de inmediato la aplicación desde la raíz y resuelva cualquier subruta o recarga de URL en el cliente sin arrojar 404, cumpliendo con los estándares canónicos del ecosistema Vite + Vercel.

### [2026-09-30] Arquitectura Mobile-First y Adaptación Responsive Integral
- **Contexto:** La plataforma Astāvik presentaba optimización enfocada en escritorio. Se requería una versión adaptativa fluida, ergonómica y minimalista en móviles (<640px), tablets (640-1024px) y desktop (>1024px) sin duplicación de componentes y respetando el sistema de diseño brutalista técnico.
- **Decisión:**
  1. *Estrategia Mobile-First & Anti-Overflow:* Adición de reglas de contención de desbordamiento horizontal en raíz (`html, body { overflow-x: hidden; width: 100%; max-width: 100vw; }`) y utilidades `.no-scrollbar` para deslizadores horizontales táctiles.
  2. *Touch Targets Ergonómicos ($\ge 44\times 44\text{ px}$):* Todos los botones, iconos de cabecera (búsqueda, carrito, hamburguesa), chips de talla y selectores fueron blindados a un tamaño táctil mínimo de 44px tanto en el marcado estático como en las funciones dinámicas de JS (`selectApparelSize` y `updateSizePillsUI`).
  3. *Navegación Móvil Editorial Inmersiva:* Implementación de un overlay a pantalla completa (`#mobile-nav`, `bg-[#0A0A0A]/98 backdrop-blur-2xl`) con enlaces numerados masivos, CTA de acceso y metadatos de sede, aislando la navegación de cabecera a 3 controles táctiles esenciales en pantallas pequeñas.
  4. *Bottom Sheet de Filtros (PLPs):* Colapso de filtros en móvil dentro de `#filter-bottom-sheet` con drag indicator, selección táctil de disciplina y sincronización bidireccional reactiva con los controles desktop.
  5. *Prevención de Auto-Zoom en iOS:* Inputs y selects configurados con `text-base md:text-sm` (tamaño de fuente $\ge 16\text{ px}$ en móvil) para impedir el zoom involuntario del viewport en Safari iOS.
- **Razonamiento:** Maximiza la ergonomía y usabilidad con una sola mano sin alterar la identidad de marca, reduce la fricción en el embudo de compra y garantiza total estabilidad visual sin regresiones funcionales.

### [2026-10-01] Calibración Focal Responsiva del Hero Header (Mobile-First)
- **Contexto:** En resoluciones móviles y tablets con aspect-ratio vertical, el uso de `object-center` en el asset 16:9 (`hero-cyclist-poc-forest.webp`) recortaba severamente al ciclista situado en las coordenadas derechas del encuadre físico (X: ~68%–70%), mientras que el espacio negativo de árboles ocupaba el viewport.
- **Decisión:** Implementar escala focal fluida con Tailwind: `object-[70%_center]` en mobile (<640px), `sm:object-[65%_center]` en tablet (640-1023px) y `lg:object-center` en desktop (>=1024px).
- **Razonamiento:** Mantiene al atleta y su bicicleta como sujeto protagónico sin mutilaciones periféricas en pantallas verticales, preservando el contraste con el titular "ELITE O NADA" y sin recurrir a duplicación de marcado ni volteado de imagen que invertiría la tipografía de marca.

### [2026-10-01] Arquitectura de PDP Dinámica en Next.js App Router & Paridad Visual Canónica
- **Contexto:** Construcción de la Página de Detalle de Producto (PDP) para Bicicletas de Alto Rendimiento (`Astāvik Carbon Pro 2025`, ruta dinámica `/bicicletas/[slug]`), exigiendo fidelidad absoluta al mockup de alta fidelidad, integración de Next.js 16/React 19, TypeScript, Zustand con persistencia en `localStorage`, visor táctil móvil con peek del 15% y modal pinch-to-zoom.
- **Decisión:**
  1. *Estructura Dinámica Next.js App Router:* Creación de `types/bike.ts`, dataset estructurado `data/bike-products.ts` y ruta dinámica `app/bicicletas/[slug]/page.tsx` con soporte de generación estática (`generateStaticParams`).
  2. *Galería Dual & Mobile Peek 15%:* Desktop Viewer v3.4 con HUD técnico superior (versión de visor, resolución 4K, botón 360° spin) e inferior (peso 6.82 KG, grupo, paso de rueda 34mm e inspección 120 puntos); contenedor móvil con slides a `85vw` en `scroll-snap` revelando un 15% de la siguiente imagen sin controles intrusivos.
  3. *Modal Multitáctil Pinch-to-Zoom:* Modal inmersivo a pantalla completa (`PinchZoomModal`) con cálculo euclidiano de distancia de dos dedos para zoom continuo (hasta 3.5x), paneo y controles de accesibilidad.
  4. *Calculadora Biomecánica & Persistencia Zustand:* Stores independientes (`useCartStore` y `useBiomechanicsStore`) con middleware persistente en `localStorage`. Selector interactivo de tallas (`XS`, `S`, `M`, `L`, `XL`) con sincronización bidireccional entre recomendación antropométrica y resaltado en la matriz CAD de geometría.
  5. *Ingeniería CAD 2D & Matriz de Componentes:* Esquema vectorial de arquitectura de cuadro con cotas de Stack, Reach y Wheelbase, tabla de especificaciones geométricas de 6 medidas por talla y grid de 6 especificaciones de fábrica con peso verificado 6.82 KG.
  6. *Paridad y Cero Regresiones:* Sincronización idéntica en `code.html` y `index.html` asegurando que la suite de Vitest (9/9 tests exitosos) y ambas compilaciones (`npm run build` y `npm run next:build`) ejecuten en <1.5s sin fallos.
- **Razonamiento:** Ofrece una arquitectura desacoplada para producción y escalabilidad, cumpliendo estrictamente con el PRD y el sistema de diseño Void Black de Astāvik.

### [2026-11-26] Saneamiento de Git Sequencer y Aislamiento de Storage en Suite de Pruebas
- **Contexto:** Al ejecutar la suite de pruebas unitarias (`npm test`), Zustand emitía advertencias en consola (`stderr`) por ausencia de `localStorage` en el entorno Node.js, impidiendo la verificación empírica de la persistencia real del carrito; simultáneamente, existía un estado residual de `git revert` suspendido en `.git/sequencer`.
- **Decisión:**
  1. *Cancelación de Revert Residual:* Ejecución de `git revert --abort` para devolver el árbol de trabajo a un estado limpio sin alterar código ni historia.
  2. *Mock de Storage en Memoria para Vitest:* Configuración de un mock para `globalThis.localStorage` y `globalThis.window` en `tests/pdp.test.js`, combinado con importación dinámica de `useCartStore` para asegurar que el middleware de Zustand reconozca el almacenamiento desde su instanciación.
  3. *Aserción de Persistencia Real:* Adición de comprobaciones para verificar que la información del carrito efectivamente se guarde y actualice en el almacenamiento con la clave canónica `'astavik-cart-storage'`.
- **Razonamiento:** Erradica el ruido en consola durante las pruebas, eleva la cobertura empírica verificando la persistencia real del carrito y previene bloqueos en el control de versiones.

### [2026-12-07] Fase 1: Consolidación en Next.js App Router como Motor Único Canónico
- **Contexto:** Existía una doble arquitectura entre la SPA estática (`index.html`/`code.html` con Vite) y la PDP en Next.js App Router (`app/bicicletas/[slug]`), generando riesgo de desincronización de precios/contenido y bloqueando el avance hacia webhooks backend (Fase 2) y base de datos (Fase 3).
- **Decisión:**
  1. *Motor Único:* Consolidar toda la plataforma en Next.js 16 App Router (`app/page.tsx`, `/bicicletas`, `/bicicletas/[slug]`, `/equipamiento`, `/indumentaria`, `/taller`) bajo un `SiteShell` global compartido en `app/layout.tsx`.
  2. *Dataset Unificado:* Centralizar las 8 bicicletas en `data/bike-products.ts` (con resolución de slugs canónicos y aliases legacy) y el resto del catálogo (equipamiento, indumentaria, taller e índice global de búsqueda de 24 ítems) en `data/catalog.ts`.
  3. *Limpieza y Despliegue:* Eliminar los archivos redundantes de la SPA monolítica (`index.html`, `code.html`, `vite.config.js`), actualizar `package.json` para que `dev`/`build`/`start` ejecuten Next.js, y corregir `vercel.json` a `{"framework": "nextjs"}`.
- **Razonamiento:** Elimina la duplicidad de código y datos, habilita rutas canónicas indexables (SEO/SSG) con transiciones fluidas y deja lista la base server-side para Wompi y la base de datos de Pits.





### [2026-12-15] Remediación QA Integral: Inventario Real, `partialize` en Zustand, Ficha CAD y Assets Físicos
- **Contexto:** Una auditoría QA completa (estática + E2E en navegador Desktop/Móvil) identificó bugs de stock en PDP (`inStock: false` seleccionable), reapertura del carrito tras recarga por persistencia de flags UI, error de consola en listener `wheel` pasivo del visor 4K, búsqueda sensible a tildes/`ñ`, `dxfDownloadUrl: '#'` roto, 404 genérico, imágenes WebP sin comprimir (14.31 MB totales) y `public/assets` configurado como Windows NTFS Junction.
- **Decisión:**
  1. Excluir siempre flags efímeros de UI (`isDrawerOpen`, `isModalOpen`) mediante `partialize` en stores Zustand persistentes.
  2. Mantener visibles las 4 categorías futuras de `/equipamiento` con badge `PRÓXIMAMENTE` y CTA a WhatsApp, y generar en cliente la ficha técnica CAD descargable (`.txt`) con las cotas reales del modelo/talla.
  3. Reemplazar el Junction `public/assets` por carpeta física única, recomprimir los `.webp` en disco (`14.31 MB → 2.31 MB`) conservando `unoptimized: true`, migrar fuentes a `next/font/google` y centralizar URLs de contacto en `lib/config.ts` (`NEXT_PUBLIC_*`).
- **Razonamiento:** Blindaje real de producción en Vercel/Linux, mejora drástica de LCP, accesibilidad WCAG AA y paridad funcional completa sin romper la portabilidad estática.

### [2026-12-20] Arquitectura `HeroHeader.tsx` con Parallax Multicapa, Tilt 3D y Bleed Acotado
- **Contexto:** Reemplazo del Hero estático de la Home por un componente editable con 4 capas WebP de profundidad (`public/images/hero/`), scroll parallax y seguimiento 3D del cursor solo en desktop (`pointer: fine`).
- **Decisión:**
  1. Desacoplar copy/CTAs en `data/hero.ts` (`HeroHeaderProps`, `DEFAULT_HERO_PROPS`) y la matemática pura en `lib/hero-parallax.ts` (`lerp: 0.07`, `maxTiltDeg: 2.5`), con texto HTML semántico y seleccionable en `z-50` por defecto (prop `textLayerZIndex?: 35 | 50`).
  2. Aislar el stacking context con `isolate` para que `z-40`/`z-50` del Hero nunca interfieran con `HeaderNavbar` (`sticky top-0 z-40`), drawers ni modales.
  3. Acotar el recorrido de scroll (`scrollProgress * Math.min(safeHeight * 0.18, 180) * scrollFactor`) dentro del bleed `-inset-12` + `scale-[1.12]`, evitando cortes en el borde inferior detectados en QA a `scrollY = 300px`.
  4. Añadir scrim dual (`z-[32]` + `z-[42]` cuando `textLayerZIndex === 50`) para mantener contraste WCAG AA sobre el tronco verde brillante en móvil (`390×844`) y cambiar `overflow-x: hidden` a `overflow-x: clip` en `app/globals.css` para restaurar `position: sticky` del header.
- **Razonamiento:** Mantiene 60fps sin re-renders por frame (`rAF` + refs DOM directas), cero bordes vacíos en scroll, accesibilidad real (`prefers-reduced-motion`, único `<h1>`, WCAG AA) y portabilidad hacia un CMS futuro.
