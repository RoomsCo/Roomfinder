# Williams Claros · `feature/s2-anfitrion`

Lee primero [README.md](README.md) y [SPEC.md](../../SPEC.md). Puedes ajustar este archivo a tu manera.

## Estado al 1 de diciembre

Este archivo es el encargo inicial. El detalle de lo hecho, con decisiones y pruebas, está en
[avance/williams.md](avance/williams.md).

| Parte | Estado |
|---|---|
| `chat.js` y asistente (`agent.js`): 7 herramientas, voz, foto, entrevista y recorte del historial | ✅ Hecho y probado con la API real |
| 15 Panel | ✅ Hecho |
| 16 Publicación | ✅ Hecho (valida con `validacion.js` de Santiago) |
| 17 Interesados con "Resumir con IA" | ✅ Hecho |
| 18 Solicitudes | ✅ Hecho |
| 19 Reportes | ✅ Hecho |
| `auth.js` en las 5 pantallas | ✅ Enlazado; funciona cuando el PR #7 de Santiago esté en `develop` |
| Micrófono y voz con un navegador real (Edge o Chrome, y celular por https) | ⚠️ Falta probar |
| Número de cada historia de usuario en el Product Backlog | ⚠️ Falta confirmar |
| Validación con usuarios (guion listo en `informe/williams/validacion-guion.md`) | ⚠️ Faltan las entrevistas |

## Código

**Tuyo:** `pages/anfitrion/*` (15 a 19), `css/anfitrion.css`, `css/asistente.css`, `js/anfitrion.js`,
`js/agent.js` y `netlify/functions/chat.js`. Tú pones la `ANTHROPIC_API_KEY` en tu `.env` y en Netlify.
Historias probables: US04, US05 y US08 (publicar y gestionar habitaciones), US06 (comparar interesados),
US14 (reporte de demanda) y US13 o US18 (asistente conversacional por voz). Confírmalas con el Product
Backlog actual.

Guía completa del agente, con el código paso a paso:
https://claude.ai/artifact/9nQirsHNai1z3U2czFngQB#agente (sección "El código" y "La voz"). Base: la
demo del profesor `proyecto_netlify.zip` (`agent.js` y `netlify/functions/chat.js`), adaptada de
OpenAI a Claude.

### El asistente (la IA generativa del criterio 2)

| Pieza | Qué hace |
|---|---|
| `netlify/functions/chat.js` | Proxy a `https://api.anthropic.com/v1/messages` con `x-api-key` desde `process.env.ANTHROPIC_API_KEY`. **Fija en el servidor** el modelo (`claude-haiku-5-5`) y `max_tokens`, y devuelve el estado de error tal cual |
| `js/agent.js`: herramientas | `buscar_habitaciones`, `solicitar_visita`, `ver_mis_solicitudes`, `resumir_interesados`, `ver_reportes`, `crear_publicacion` y `guardar_preferencias`. Cada una lee y escribe `localStorage` con el contrato del SPEC y **valida en el código** la sesión, el rol y el formato de fecha. Si algo falla, devuelve `{ error }` en vez de lanzar |
| `js/agent.js`: bucle | Envía la conversación; mientras `stop_reason === "tool_use"`, ejecuta las herramientas y devuelve **un solo** mensaje `user` con todos los `tool_result`. Al final muestra los bloques `text` |
| `js/agent.js`: errores (API REST) | `response.ok`, `try/catch`, mensaje visible "No pude conectar con el asistente…" y la app sigue funcionando sin él |
| Voz | Micrófono con `webkitSpeechRecognition` (`es-PE`) y respuesta con `speechSynthesis`, con una voz `es-PE` (Camila en Edge), si no una latinoamericana (`es-US`, la de Google en Chrome y Android) y si no cualquier español |
| Chat | Se monta en `<div id="asistente">` (Jeremy lo deja en 07, 08 y 11). Lista de mensajes con `aria-live="polite"`, `textContent` para el texto del modelo, indicador de "escribiendo" |

**Prueba local:** `npx netlify dev`. Con Live Server el sitio abre, pero el chat no funciona.

### Las pantallas del anfitrión

| Pantalla | Qué tiene que hacer el JavaScript |
|---|---|
| 15 Panel | Indicadores reales desde los datos: publicaciones activas, visitas pendientes e interesados. Lista de "próximas visitas" |
| 16 Publicación | **Crear y editar** una habitación (`?id=` para editar) en `rf_habitaciones` con `anfitrionId` de la sesión, validada con `validacion.js`. Disponibilidad de visita con los chips Lu a Do. Activar o pausar. Toast al guardar |
| 17 Interesados | Interesados = estudiantes con visita en la habitación (contrato). Seleccionar 2 o más y llenar la tabla de comparación con sus preferencias. Botón **"Resumir con IA"**: la función concreta del producto con IA generativa |
| 18 Solicitudes | Aceptar o rechazar visitas (`estado`), filtros por estado, sin recargar |
| 19 Reportes | Contar solicitudes por distrito y por rango de precio desde `rf_visitas` + `rf_habitaciones`. Barras con CSS (ancho según %), sin librerías de gráficos |

**Estilo:** el anfitrión es un panel de gestión y debe sentirse distinto del lado estudiante: tarjetas
de indicadores con cifras grandes, tabla de comparación que resalte al mejor candidato en cada criterio,
barras de demanda y un asistente con identidad propia (avatar, burbuja, estado del micrófono). Saca las
capturas "antes" hoy.

## Informe y entregables (sesión de informe)

| Sección | Qué necesita |
|---|---|
| **Validación con usuarios** | Guion para los 6 entrevistados (3 estudiantes y 3 anfitriones) con **tareas concretas que comparen formulario vs. agente por voz**. Estudiante: pedir una visita en Surco por menos de S/ 900 para el sábado, primero con el formulario y después hablándole al asistente. Anfitrión: elegir entre los interesados con la tabla y después con el resumen de la IA. Preguntas en cada paso y puntos de mejora. Consolidado con el enlace de YouTube y los hallazgos de cada video. **Pásale el guion al grupo hoy** |
| **Declaración de Uso de IA** (consolidas) | `report_ia_1ACC0237-202620.docx` armado con las secciones "IA usada" de los cuatro avances. Separa dos cosas: la IA **dentro del producto** (Claude Haiku por API en el asistente) y la IA **usada para desarrollar** (herramienta, para qué y qué se cambió a mano) |
| **Presentación** (armas) | `keynote_1ACC0237-202620.pptx` en el orden de la rúbrica: Cap. IV (Sprint 2), Cap. V (despliegue) y Cap. VI (heurísticas y validación), con la **demo en vivo** de la versión desplegada. 12 minutos como máximo. Cada uno te pasa sus diapositivas |
| Tu parte | Fila del Student Outcome, heurísticas de 15 a 19 y del asistente, 2 entrevistas a anfitriones |
