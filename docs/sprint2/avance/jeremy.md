# Avance · Jeremy · `feature/s2-estudiante`

## 2026-11-30 · Pantallas 07 a 13 con JavaScript y localStorage
- Archivos: `js/habitaciones.js` (07 a 10), `js/visitas.js` (11 a 13), `css/estudiante.css` (secciones nuevas al final), `pages/estudiante/` explorar, detalle-habitacion, favoritos, comparar, solicitar-visita, confirmacion-solicitud y mis-solicitudes.
- Commit propuesto: ver el historial de la rama (el integrante pone el hash cuando lo haga)
- Historia de usuario: US09 (búsqueda por campus), US10 (filtros de presupuesto), US11 (compatibilidad de hábitos), US12 (tiempo al campus), US17 (agendar visita). ⚠️ PENDIENTE: confirmar los números con el Product Backlog actual.
- Capturas: `capturas/jeremy/<pantalla>-despues-375.png` y `-1440.png` (las 7 pantallas). ⚠️ PENDIENTE: copiar aquí las capturas "antes" con el nombre `<pantalla>-antes-375.png` y `-1440.png`.
- Decisiones:
  - Las tarjetas ya no están escritas en el HTML: se generan desde `rf_habitaciones` con `textContent` (nunca `innerHTML`).
  - Favoritos: `rf_favoritos` guarda `{ usuarioId, habitacionId }` tal como pide el contrato; el corazón usa `<button aria-pressed>`.
  - Filtros de explorar: el buscador usa el evento `input` y los chips el evento `change`. El valor del chip de distrito es el texto exacto de `datos.js` ("Santiago de Surco"), porque `filtrarHabitaciones` compara contra `habitacion.distrito`.
  - El detalle y la solicitud leen `?id=` de la URL. Si el id no existe, se muestra un estado de error dentro de la misma pantalla.
  - Comparar no usa una clave nueva de localStorage: las habitaciones a comparar viajan en la URL (`comparar.html?ids=1,2`), así el contrato de datos no cambia.
  - Compatibilidad (US11): el contrato no guarda reglas por habitación. Se definió `REGLAS_HABITACION` en `habitaciones.js` con la misma forma que `preferencias` y se calcula el porcentaje de las 5 preferencias que coinciden. La habitación 1 usa las reglas del mock-up; las de las habitaciones 2 a 4 son valores de ejemplo. ⚠️ PENDIENTE: confirmar con el grupo si las reglas de 2 a 4 se quedan así o se guardan en `datos.js`.
  - Pestañas de 13: Próximas = Pendiente o Confirmada con fecha futura; Pendientes = solo Pendiente futura; Historial = todo lo demás (canceladas, rechazadas y pasadas).
  - Regla de "hasta 3 horas antes": `puedeModificarVisita` compara el inicio de la visita con la hora actual. Si faltan menos de 3 horas no aparecen Cancelar ni Reprogramar y se explica por qué. Reprogramar deja la visita en `Pendiente` porque el anfitrión debe volver a confirmarla.
  - Cancelar pide una confirmación en dos pasos dentro de la tarjeta (sin `confirm()`), para evitar cancelaciones por accidente.
  - Validación de fecha y hora con la Constraint Validation API (`required`, `setCustomValidity`, `checkValidity`), mensaje debajo del campo con `aria-describedby` y `aria-invalid`. Se escribió dentro de `visitas.js` porque `validacion.js` todavía no estaba en `develop`. ⚠️ PENDIENTE: decidir si se migra a `validacion.js` de Santiago cuando se integre.
  - Sin sesión (`rf_sesion_actual` en `null`) se usa a María (id 1) para poder probar. Al integrar `auth.js`, la sesión real toma su lugar sin cambiar nada.
  - Estilo (heurística 8): foto como protagonista con zoom suave, precio destacado, "min al campus" en color secundario, tarjetas con elevación al pasar el cursor, aparición de 200 ms al filtrar, toast de confirmación y estados vacíos con acción. Todo con variables de `base.css` y con `prefers-reduced-motion` respetado.
  - Choque de CSS detectado: `anfitrion.css` define `.app-field__error` con `display: none` y marca en rojo cualquier `.app-field` con un campo `:invalid`. Por eso las clases de error de estudiante se llaman `student-field-error` y hay un override acotado a `.page-request` y `.page-visits`. ⚠️ PENDIENTE: avisar a Williams para que acote esas reglas a `.publish`.
  - Una sola foto por habitación: el contrato solo guarda `imagen`, así que el detalle muestra una foto ancha en vez de la galería de dos fotos del mock-up.
  - Las filas "Baño" del mock-up de comparar se quitaron porque ese dato no existe en el contrato.
- IA usada: Claude (claude.ai, Claude Pro) · se le pidió implementar las pantallas 07 a 13 siguiendo `SPEC.md` y `docs/sprint2/jeremy.md`, y probar el flujo en un navegador real · se aceptó el código tal como salió después de las pruebas · ⚠️ PENDIENTE: anotar lo que cambiaste a mano y las partes que puedes explicar en la exposición.
- Verificación hecha en un navegador real (Chromium con Playwright, sin ningún script de prueba dentro del repo): flujo completo (filtrar, favorito, detalle con id válido e inválido, comparar, solicitar con errores y con éxito, confirmación, cancelar, reprogramar y regla de 3 horas), `localStorage` con la forma del contrato y datos que persisten al recargar, consola sin errores, 375 px sin scroll horizontal en las 7 pantallas, textos en en_US sin claves sin traducir, y el foco con Tab llega a enlaces y botones.
- Para el informe: sí
