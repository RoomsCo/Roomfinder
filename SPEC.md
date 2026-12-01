# RoomFinder

Sitio web responsivo donde estudiantes universitarios encuentran habitaciones cerca de su campus y anfitriones las publican. Startup RoomCo.

> Sprint 2 (TB4): las 18 pantallas del Sprint 1 ganan comportamiento con JavaScript, consumen una API REST
> y usan un modelo de IA generativa (Claude) en el asistente. El reparto por integrante está en
> [docs/sprint2/](docs/sprint2/README.md).

## Datos
- Figma: https://www.figma.com/design/xjYFuz0dnfAjgzTHst7P5y/RoomFinder_PRINCIPAL
- Página del Figma con las pantallas: «3.4 · Mock-ups» (tableros «04 · Mockups · Desktop» y «04 · Mockups · Mobile»)
- Sistema de diseño: página «3.3 · Sistema de diseño» y variables de las colecciones «RoomFinder · Primitivos» y «RoomFinder · Sistema»
- Fuente: Inter
- Tecnologías: HTML5, CSS3 y JavaScript puro. Despliegue en Netlify, con una función serverless para la IA.

## Estructura

```
├── index.html                  # 01 Landing page
├── terminos.html               # Términos de Servicio (enlazados en el footer de la landing y de la app)
├── netlify.toml                # Qué publica Netlify y dónde están las funciones
├── .env.example                # ANTHROPIC_API_KEY=… · el .env real nunca se sube
├── netlify/functions/chat.js   # Proxy a la API de Claude: agrega la clave en el servidor
├── css/
│   ├── styles.css              # El único CSS que enlaza cada página: reúne los demás con @import
│   ├── base.css                # Tokens del Figma, reset y base
│   ├── app.css                 # Componentes de la app: cabecera, botones, chips, campos, tarjetas
│   ├── landing.css             # 01
│   ├── acceso.css              # 02 a 06
│   ├── estudiante.css          # 07 a 13
│   ├── perfil.css              # 14
│   ├── anfitrion.css           # 15 a 19
│   └── asistente.css           # Chat del asistente y voz
├── js/
│   ├── localstorage.js         # guardarDatos y leerDatos (plantilla del curso)
│   ├── datos.js                # Datos iniciales: el contrato de datos
│   ├── i18n.js                 # agregarTextos, t, aplicarIdioma
│   ├── validacion.js           # Validación de formularios con la Constraint Validation API
│   ├── auth.js                 # Crear cuenta, login, rol, sesión, cerrar sesión, guardas por rol
│   ├── landing.js              # 01
│   ├── habitaciones.js         # 07 a 10: explorar, filtros, detalle, favoritos, comparar
│   ├── visitas.js              # 11 a 13: solicitar, confirmar, mis solicitudes
│   ├── perfil.js               # 14
│   ├── anfitrion.js            # 15 a 19: panel, publicación, solicitudes, interesados, reportes
│   └── agent.js                # Asistente: herramientas, bucle con Claude, micrófono y voz
├── img/
└── pages/
    ├── auth/                   # 02 login · 03 recuperar-contrasena · 04 crear-cuenta · 05 seleccion-rol · 06 verificar-correo
    ├── estudiante/             # 07 explorar · 08 detalle-habitacion · 09 favoritos · 10 comparar
    │                           # 11 solicitar-visita · 12 confirmacion-solicitud · 13 mis-solicitudes · 14 perfil
    └── anfitrion/              # 15 panel · 16 publicacion · 17 interesados · 18 solicitudes · 19 reportes
```

## Responsables por archivo

Cada integrante edita **solo sus archivos**. Lo marcado como compartido se cambia con un PR pequeño y
avisando al grupo, porque lo usan todos.

| Archivo | Responsable |
|---|---|
| `index.html`, `terminos.html`, `css/landing.css`, `js/landing.js`, `js/i18n.js`, `netlify.toml` | Carlos |
| `pages/auth/*`, `pages/estudiante/perfil.html`, `css/acceso.css`, `css/perfil.css`, `js/validacion.js`, `js/auth.js`, `js/perfil.js` | Santiago |
| `pages/estudiante/*` (07 a 13), `css/estudiante.css`, `js/habitaciones.js`, `js/visitas.js` | Jeremy |
| `pages/anfitrion/*`, `css/anfitrion.css`, `css/asistente.css`, `js/anfitrion.js`, `js/agent.js`, `netlify/functions/chat.js` | Williams |
| `css/base.css`, `css/app.css`, `css/styles.css`, `js/localstorage.js`, `js/datos.js`, `SPEC.md` | **Compartido** |

## Contrato de datos (localStorage)

Todo se lee con `leerDatos(clave, datosIniciales)` y se guarda con `guardarDatos(clave, lista)`. Los datos
iniciales están en `js/datos.js`. Las ramas del Sprint 2 solo encajan si todas respetan esta forma.

| Clave | Contenido |
|---|---|
| `rf_usuarios` | `[{ id, nombre, correo, contrasena, rol, verificado, celular, carrera, sobreMi, horario?, preferencias }]` |
| `rf_sesion_actual` | `{ id, nombre, correo, rol }` o `null` si no hay sesión. Se lee con `leerDatos("rf_sesion_actual", null)` |
| `rf_habitaciones` | `[{ id, anfitrionId, titulo, distrito, precio, minutos, campus, servicios: [], imagen, disponible, descripcion, anfitrionVive, reglas }]` |
| `rf_visitas` | `[{ id, habitacionId, estudianteId, fecha: "AAAA-MM-DD", hora: "HH:MM", mensaje, estado }]` |
| `rf_favoritos` | `[{ usuarioId, habitacionId }]` |
| `rf_idioma` | `"es_419"` o `"en_US"` |

- `rol`: `"estudiante"`, `"anfitrion"` o `null` (cuenta creada sin elegir rol todavía).
- `estado` de una visita: `"Pendiente"`, `"Confirmada"`, `"Rechazada"` o `"Cancelada"`.
- `preferencias`: `{ descanso, visitas, limpieza, ruido, mascotas }` con estos valores:
  `descanso` `antes-23 | 23-01 | despues-01` · `visitas` `nunca | ocasionales | frecuentes` ·
  `limpieza` `diaria | 2-semana | semanal` · `ruido` `bajo | moderado | indiferente` ·
  `mascotas` `tiene | acepta | sin`. En un anfitrión, `preferencias` es **lo que espera de su roomie**
  (o `null` si aún no lo llena).
- Los **interesados** de una habitación no se guardan aparte: son los estudiantes que tienen una visita en ella.
- **Reglas de convivencia** de una habitación. Tienen la misma forma y los mismos valores que `preferencias`:

  | `anfitrionVive` | Caso | De dónde salen las reglas |
  |---|---|---|
  | `true` | Busca roomie: comparte la casa | `preferencias` del anfitrión. Son las de la **persona**: iguales en todas sus publicaciones, y `reglas` va `null` |
  | `false` | Solo alquila: puede tener varias habitaciones en distintos lugares | `reglas` de **esa habitación**: cada una puede ser distinta |

  Todas las pantallas las leen con la misma regla, sin tablas fijas por `id`:

  ```js
  const reglasDe = (habitacion, anfitrion) =>
    habitacion.anfitrionVive ? anfitrion?.preferencias ?? null : habitacion.reglas ?? null;
  ```

  Si el resultado es `null`, la compatibilidad no se calcula y se muestra "Sin reglas para comparar".
- `imagen` puede ser de dos formas: el **nombre de un archivo** en `img/` (los datos iniciales) o una **data URL**
  (`"data:image/jpeg;base64,…"`) cuando la foto se subió desde la 16 o desde el asistente. Toda pantalla que pinte
  una habitación usa la misma regla:

  ```js
  const rutaFoto = (imagen) => (imagen?.startsWith("data:") ? imagen : `../../img/${imagen}`);
  ```
- Los `id` nuevos se generan con `Date.now()`.
- La habitación que abre el detalle o la solicitud va en la URL: `detalle-habitacion.html?id=3`.
- Usuarios de prueba: `maria.lopez@upc.edu.pe` (estudiante) y `andrea.rios@gmail.com` (anfitriona), contraseña `12345678`.

## Cómo se cargan los scripts

Al final de cada página, con `defer` y en este orden. Cada página carga solo lo que usa:

```html
<script defer src="../../js/localstorage.js"></script>
<script defer src="../../js/datos.js"></script>
<script defer src="../../js/i18n.js"></script>
<script defer src="../../js/validacion.js"></script>   <!-- si la página tiene formulario -->
<script defer src="../../js/auth.js"></script>
<script defer src="../../js/<area>.js"></script>
<script defer src="../../js/agent.js"></script>        <!-- si la página muestra el asistente -->
```

Son scripts clásicos que comparten el ámbito global: **dos archivos no pueden declarar el mismo nombre**.
Antes de crear una función, búscala en `js/`.

## Reglas

- **JavaScript:** puro, sin librerías, frameworks ni CDNs. Funciones flecha con nombre. `addEventListener`,
  nunca `onclick` en el HTML. Para texto que viene de datos o del modelo, `textContent`, no `innerHTML`.
- **Formularios:** el botón que envía es `<button type="submit">`, no un `<a href>`, y el `<form>` no lleva
  `method="dialog"`. Se valida con la Constraint Validation API de `js/validacion.js`; el mensaje de error
  va en el elemento que nombra `aria-describedby` del campo, y el campo inválido lleva `aria-invalid="true"`.
- **Estados visibles:** toda acción muestra su resultado (mensaje, cambio de estado, lista actualizada) sin
  recargar. Los estados vacío y de error son estados de la misma pantalla, no páginas nuevas.
- **API e IA:** las llamadas de red usan `fetch` con `async/await`, revisan `response.ok` y van en `try/catch`
  con un mensaje visible si fallan. La clave de la API **nunca** va en `js/`: solo en `.env` y en Netlify.
- **i18n:** todo texto visible lleva `data-i18n="area.clave"` y sus dos traducciones con `agregarTextos`
  en el JS del área. Atributos: `data-i18n-aria` y `data-i18n-placeholder`.
- **a11y:** `aria-label` en botones de solo ícono, `aria-live="polite"` en mensajes que aparecen solos,
  `aria-current="page"` en el menú y foco visible.
- **CSS:** cada área escribe solo en su archivo y usa solo `var(--…)` de `base.css`. Nada de colores,
  fuentes, tamaños ni radios sueltos. Sin estilos inline ni `!important`. Mobile first con
  `@media (min-width: 768px)`.
- **HTML:** semántico, un solo `<h1>` por página, `alt` en imágenes y `<label>` en cada campo.
- **Rutas:** relativas. `index.html` usa `css/`, `js/` e `img/`; las páginas de `pages/<grupo>/` usan `../../`.
- **Footer:** la landing y cada pantalla de la app enlazan `terminos.html`.
- **Git:** una rama `feature/s2-…` por integrante desde `develop`, PR a `develop` revisado por otro integrante.
  Commits en Conventional Commits (`feat(anfitrion): …`), hechos por el integrante con su propia cuenta,
  sin `Co-Authored-By`.
- Si dudas, pregunta. No inventes pantallas.
