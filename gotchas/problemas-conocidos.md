# Gotchas y Problemas Conocidos

Este archivo recopila comportamientos inesperados, fallos sutiles y soluciones probadas en el proyecto Astāvik.

## Gotchas Identificados

### 1. Incompatibilidad de Fuentes en CDN Tailwind (`code.html`)
- **Síntoma:** En `code.html`, se importó Google Fonts con `Outfit` y `Montserrat`, pero la configuración en `<script id="tailwind-config">` asignaba `sans`, `serif` y `mono` a `Outfit`, dejando `montserrat` separado.
- **Causa:** Conflicto de fallback de fuentes en Tailwind.
- **Solución:** Usar la clase explícita `font-montserrat` para titulares masivos y `font-sans` para cuerpos de texto según el sistema de diseño.

### 2. Formateo de Precios en Moneda Local (COP)
- **Síntoma:** Error en búsquedas o renderizado cuando se mezclan cadenas `$18.500.000` con enteros numéricos.
- **Solución:** Mantener siempre el valor como entero `18500000` en el estado/data y usar un formateador `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })` en la vista.

### 3. Pérdida de Datos en Formulario de Taller por Cierre Accidental
- **Síntoma:** Abandono del formulario de agendamiento de taller al cambiar de pestaña o sufrir microcortes de red.
- **Solución:** Guardar borrador en `localStorage` en cada evento `change`/`input` y restaurar al recargar la página.

### 4. Vaciado Prematuro del Carrito en Pasarelas Asíncronas
- **Síntoma:** El carrito se vaciaba antes de recibir la confirmación de la pasarela de pago; si el usuario era rechazado o la transacción fallaba, sus productos se perdían forzándolo a reconstruir el pedido.
- **Solución:** Vaciar el carrito única y exclusivamente tras el evento de éxito `APPROVED`. En estados `DECLINED` o `ERROR`, mantener la orden viva en memoria y `localStorage`.

### 5. Botón Atrás del Navegador Expulsa de la Aplicación en SPAs
- **Síntoma:** Al cambiar de pestañas en una SPA basada en `display: none / flex`, el historial del navegador no registra los cambios. Al pulsar "Atrás", el navegador salía completamente del sitio.
- **Solución:** Disparar `history.pushState({ view }, '', '#' + view)` en cada transición y escuchar `popstate` para restaurar la vista correspondiente sin recargar la página.

### 6. Error ENOENT al consultar o instalar paquetes globales en Windows
- **Síntoma:** `npm error enoent ENOENT: no such file or directory, lstat 'C:\Users\...\AppData\Roaming\npm'` al ejecutar comandos de npm.
- **Causa:** El directorio prefix de npm no se crea automáticamente en ciertas instalaciones limpias de Node.js en Windows.
- **Solución:** Crear manualmente la carpeta `AppData\Roaming\npm` en el perfil del usuario antes de ejecutar operaciones de npm.

### 7. Error de Codificación Unicode (cp1252) con el Carácter 'ā' en Consola Windows
- **Síntoma:** `UnicodeEncodeError: 'charmap' codec can't encode character '\u0101'` al imprimir cadenas que contienen `Astāvik` en scripts de Python ejecutados desde PowerShell.
- **Causa:** La consola estándar de Windows usa CP1252 por defecto, la cual no puede mapear el carácter latino extendido `ā` (U+0101).
- **Solución:** Reconfigurar la salida estándar al inicio de scripts de testing con `sys.stdout.reconfigure(encoding='utf-8')` o escribir los reportes directamente a disco en UTF-8.

### 8. Error 404 (NOT_FOUND) en Despliegues de Vercel por Ausencia de index.html y Reglas SPA
- **Síntoma:** Al desplegar en Vercel, ingresar a la URL raíz o a cualquier ruta devuelve HTTP 404 NOT_FOUND.
- **Causa:** El proyecto utilizaba `code.html` como punto de entrada de Vite, por lo que el build generaba únicamente `dist/code.html` y no `dist/index.html`. Vercel busca por defecto `index.html` en el directorio de salida (`dist`) y requiere reescritura para SPAs.
- **Solución:** 
  1. Mantener `index.html` canónico en la raíz del proyecto.
  2. Configurar `base: '/'` y salida a `dist` en `vite.config.js` con `rollupOptions.input` apuntando a `index.html`.
  3. Crear `vercel.json` con la regla canónica de reescritura: `{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}`.

### 9. Zoom Automático Involuntario en iOS Safari al Enfocar Inputs
- **Síntoma:** Al tocar cualquier campo de texto o select en iPhone / Safari, el navegador hace zoom automático forzado hacia el input, rompiendo el encuadre del layout responsive.
- **Causa:** WebKit / iOS Safari aplica zoom de aproximación obligatorio en campos de formulario con `font-size` menor a 16px (1rem).
- **Solución:** Aplicar `text-base md:text-sm` (16px en móvil, 14px en escritorio) en todos los `<input>`, `<select>` y `<textarea>`.

### 10. Reversión de Touch Targets a < 44px por Reasignación de `className` en JS Dinámico
- **Síntoma:** Los botones de selección de talla de indumentaria y cuadro de bicicleta pierden sus dimensiones táctiles accesibles ($\ge 44\times 44\text{ px}$) tras ser presionados por el usuario.
- **Causa:** Funciones JS como `selectApparelSize(btn, size)` y `updateSizePillsUI()` reescribían directamente `btn.className` con cadenas de clases fijas que omitían `min-w-[44px] min-h-[44px] flex items-center justify-center`.
- **Solución:** Incluir siempre las clases de tamaño táctil mínimo (`min-w-[44px] min-h-[44px] flex items-center justify-center`) dentro de las cadenas de reasignación dinámica de clases en el script del cliente.

### 11. Advertencias en pruebas unitarias por ausencia de `localStorage` en entorno Node.js
- **Síntoma:** Al ejecutar `npm test` con Vitest, la consola emitía múltiples advertencias `[zustand persist middleware] Unable to update item 'astavik-cart-storage', the given storage is currently unavailable`.
- **Causa:** Zustand evalúa el almacenamiento persistente al instanciar el store; en un entorno Node.js sin navegador (sin jsdom global configurado), `window.localStorage` es indefinido.
- **Solución:** Inicializar un mock en memoria de `globalThis.localStorage` y `globalThis.window` antes de importar dinámicamente los stores persistentes en los archivos de test (`tests/pdp.test.js`), validando de paso que los ítems realmente se serialicen y persistan.

### 12. Estado suspendido de `git revert` bloqueando el árbol de trabajo
- **Síntoma:** `git status` reportaba `Revert currently in progress. (run "git revert --continue" to continue)`.
- **Causa:** Se inició una operación de revert que quedó interrumpida en `.git/sequencer` sin completarse ni abortarse.
- **Solución:** Ejecutar `git revert --abort` para cancelar la secuencia residual y restaurar el working tree a un estado 100% limpio sin alteración de ramas ni pérdida de historial.





### 13. Error de consola `Unable to preventDefault inside passive event listener invocation` en React `onWheel`
- **Síntoma:** Al usar la rueda del mouse en `PinchZoomModal`, Chrome emite error en consola al llamar `e.preventDefault()` dentro del handler `onWheel` de React.
- **Causa:** React registra eventos `wheel` como pasivos (`passive: true`) por defecto en navegadores modernos.
- **Solución:** Registrar un listener nativo `addEventListener('wheel', handler, { passive: false })` sobre `containerRef.current` dentro de `useEffect` con limpieza en el retorno.

### 14. Reapertura automática de drawers/modales al recargar por Zustand `persist` sin `partialize`
- **Síntoma:** `CartDrawer` o `BiomechanicalCalculatorModal` aparecían abiertos automáticamente al recargar la página tras haber interactuado con ellos.
- **Causa:** El middleware `persist` serializaba el estado completo incluyendo flags transitorios (`isDrawerOpen`, `isModalOpen`).
- **Solución:** Definir `partialize` explícitamente en cada store persistente para guardar únicamente datos de dominio (`items`, medidas antropométricas) y excluir estados de apertura de UI.

### 15. `overflow-x: hidden` en `html, body` rompe `position: sticky` en `HeaderNavbar`
- **Síntoma:** Al hacer scroll vertical (`scrollY = 300px`), `<header class="sticky top-0 z-40">` se desplazaba fuera del viewport (`y = -300`) en lugar de permanecer fijo arriba.
- **Causa:** Según la especificación CSS, establecer `overflow-x: hidden` simultáneamente en `html` y `body` computa `overflow-y: auto` en `body`, creando un scroll-container intermedio que anula el anclaje `sticky` al viewport.
- **Solución:** Usar `overflow-x: clip;` en `app/globals.css` para prevenir desbordamiento horizontal sin crear un scroll-container implícito.
