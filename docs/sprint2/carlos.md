# Carlos Chavez · `feature/s2-landing` · Team Leader

Lee primero [README.md](README.md) y [SPEC.md](../../SPEC.md). Puedes ajustar este archivo a tu manera.

## Código

**Tuyo:** `index.html`, `terminos.html`, `css/landing.css`, `js/landing.js`, `js/i18n.js`, `netlify.toml`.
Historias probables: US19 (secciones informativas) y US20 (captación de interesados). Confírmalas con
el Product Backlog actual.

| Qué | Detalle |
|---|---|
| **i18n en toda la landing** | `data-i18n` en cada texto de `index.html` y sus dos idiomas en `js/landing.js` con `agregarTextos`. El botón del globo ya está dibujado: que cambie entre `es_419` y `en_US` con `aplicarIdioma` y muestre el idioma activo (`aria-pressed` o el texto `ES`/`EN`). El motor base ya está en `js/i18n.js`; puedes mejorarlo, pero no cambies sus nombres (`agregarTextos`, `t`, `aplicarIdioma`) porque los usan todas las ramas |
| **Botón de idioma reutilizable** | Una función en `i18n.js` que cualquier página active con un botón `data-cambiar-idioma`, para que los demás solo pongan el botón en su cabecera |
| **JS de la landing** | Menú móvil con `aria-expanded`. Formulario de captación (US20): correo validado con `validacion.js` (o `reportValidity()` mientras Santiago no fusione), guardado en `rf_interesados_landing` con aviso visible "Te avisaremos…". Los CTA llevan a crear cuenta |
| **Términos de Servicio** | `terminos.html`: página propia con el estilo de la landing, redactada con el **código de ética ACM/IEEE y del CIP** (lo exige el enunciado): uso de datos en el navegador, uso del asistente con IA, responsabilidades de estudiante y anfitrión, verificación y contacto. Enlace en el footer de la landing. Pasa a cada integrante el `<a>` del footer para sus pantallas |
| **Arreglar `href="#"`** | Los enlaces del footer de la landing que van a `#` (Ayuda, Seguridad…) se conectan o se quitan. Es la corrección de la heurística 4 |
| **Despliegue en Netlify** (martes en la mañana) | Importar `RoomsCo/Roomfinder` en Netlify, rama `main`. Williams carga `ANTHROPIC_API_KEY` en las variables de entorno. Verificar que la landing y `pages/auth/login.html` abren por la URL pública y que en Functions aparece `chat` |
| **Release** | Merge `develop` → `main` con PR y etiqueta SemVer (`v2.0.0` o `v1.1.0`: elijan y justifiquen en 4.3.3) |

**Estilo:** la landing es la primera impresión, y el profesor la vio igual que la app. Dale un hero con
más peso (foto grande, titular corto, un solo CTA principal), un ritmo de secciones que alterne fondo
`--color-surface` y `--color-soft`, y cifras de confianza más visibles. Saca las capturas "antes" hoy.

## Informe (sesión de informe)

| Sección | Qué necesita |
|---|---|
| **4.3.1 Sprint Planning** | La tabla completa. Sprint Goal propuesto: "Dar comportamiento con JavaScript a la landing y a la web app, integrar el asistente con IA generativa por voz y desplegar en Netlify". Story points: suma de las US del sprint, que sale de Santiago (4.3.2). Fecha, hora y modalidad de la reunión del Sprint 2 y **captura con los cuatro visibles**: si no hubo reunión, háganla hoy por Meet, 10 minutos, y saquen la captura |
| **4.3.4 Team Collaboration Insights** | El martes, después del merge: captura de Insights → Contributors, de la lista de commits del sprint en `develop` y de los PRs `feature/s2-*`. Todos deben aparecer |
| **5.1 Evidencia de Despliegue** | La tabla: Landing Page y Web Application, repo `https://github.com/RoomsCo/Roomfinder`, "HTML5, CSS3, JavaScript", Netlify y sus URLs (`…/` y `…/pages/auth/login.html`) |
| **Informe de Participación** | `report_team_1ACC0237-202620.docx` con lo que hizo cada uno, sacado de los avances (`docs/sprint2/avance/*.md`) |
| **Zip y nombres** | `project_1ACC0237-202620.zip` sin `node_modules`, `.env` ni `.netlify`. Revisar los cinco nombres exactos antes de que suban todos |
| Tu parte | Fila del Student Outcome, heurísticas de la landing, 1 entrevista a un anfitrión, tus diapositivas |
