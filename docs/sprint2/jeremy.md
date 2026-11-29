# Hugo Jeremy Leonardo · `feature/s2-estudiante`

Lee primero [README.md](README.md) y [SPEC.md](../../SPEC.md). Puedes ajustar este archivo a tu manera.

## Código

**Tuyo:** `pages/estudiante/*` de 07 a 13, `css/estudiante.css`, `js/habitaciones.js`, `js/visitas.js`.
Historias probables: US09 (búsqueda por campus), US10 (filtros de presupuesto), US11 (compatibilidad de
hábitos), US12 (tiempo al campus) y US17 (agendar visita). Confírmalas con el Product Backlog actual.

Todos los datos salen de `localStorage` con el contrato del SPEC: `rf_habitaciones`, `rf_favoritos`,
`rf_visitas` y la sesión. Las tarjetas que hoy están escritas a mano en el HTML se generan desde los datos.

| Pantalla | Qué tiene que hacer el JavaScript |
|---|---|
| 07 Explorar | Pinta las tarjetas desde `rf_habitaciones`. Buscador por distrito o referencia (`input`), chips de distrito, precio y **minutos al campus** (`change`), contador "N habitaciones disponibles" y estado vacío "No hay habitaciones con esos filtros" con botón para limpiar. Corazón para marcar favorito |
| 08 Detalle | Lee `?id=` de la URL, pinta la habitación y muestra un error si el id no existe. Botones de favorito y "Solicitar visita" (lleva el id) |
| 09 Favoritos | Lista desde `rf_favoritos` del usuario, quitar sin recargar, estado vacío |
| 10 Comparar | Compara las habitaciones elegidas (2 o 3) en la tabla. Si hay preferencias del perfil, marca la compatibilidad (US11) |
| 11 Solicitar visita | Valida fecha (no pasada) y hora con `validacion.js`, guarda en `rf_visitas` con `estado: "Pendiente"` y pasa a 12 |
| 12 Confirmación | Muestra los datos reales de la visita recién creada |
| 13 Mis solicitudes | Pestañas Próximas, Pendientes e Historial filtrando `rf_visitas`. **Reprogramar** y **cancelar** sin recargar, con la regla "hasta 3 horas antes" |

Funciones de `habitaciones.js` y `visitas.js` con nombres claros (`filtrarHabitaciones`,
`alternarFavorito`, `crearVisita`, `cancelarVisita`…). El agente de Williams no las llama: lee
`localStorage` por su cuenta, por eso el contrato tiene que respetarse tal cual.

**Cambiar en el HTML:** botones de envío a `<button type="submit">`, cada página carga sus scripts
(orden del SPEC) y agrega `aria-live="polite"` donde aparezcan mensajes. El chat del asistente lo pone
Williams: deja un `<div id="asistente"></div>` antes de `</body>` en 07, 08 y 11.

**Estilo:** explorar es la pantalla que más se ve en la demo. Tarjetas con la foto como protagonista,
precio y "18 min al campus" como datos destacados, filtros que se ven activos, transición al filtrar y
una galería en el detalle. Saca las capturas "antes" hoy.

## Informe (sesión de informe)

| Sección | Qué necesita |
|---|---|
| **4.3.3 Development Evidence** | 3 a 5 commits **representativos del sprint, de distintos integrantes**: Repository · Branch · Commit Id · Commit Message · Qué se implementó. Recomendado: uno del asistente con IA (Williams), uno de auth o validación (Santiago), uno de filtros o visitas (tuyo), uno de i18n o despliegue (Carlos). Hash real, después del merge |
| **Conclusiones y recomendaciones** | ≥2 de cada una del TB4. Las conclusiones contrastan lo prometido en el Startup Profile (las cuatro capacidades: búsqueda con tiempo al campus, perfil de convivencia, visitas y comparación, reportes de demanda) con lo que funciona y con lo que dijeron las entrevistas. Recomendaciones alineadas al modelo de negocio |
| **Bibliografía** | APA 7, alfabética, con todo lo citado en el informe (las del TB1 a TB3 más las nuevas: MDN, documentación de la API de Claude, Netlify, Nielsen). Guía APA del ciclo. Sin acortadores de enlace |
| **Student Outcome** (consolidas) | Tabla c1/c2/c3 acumulada de TB1 a TB4 con acciones **específicas por integrante**. Recibes la fila de cada uno |
| Tu parte | Fila del Student Outcome, heurísticas de 07 a 13, 2 entrevistas a estudiantes, tus diapositivas |
