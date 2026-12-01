# Avance · Williams Claros · `feature/s2-anfitrion`

## 2026-11-29 · Función `chat.js` y agente (`agent.js`) con herramientas, chat y voz
- Archivos: `netlify/functions/chat.js`, `js/agent.js`, `css/asistente.css`, `img/icon-mic.svg` (nuevo, mismo estilo Lucide que los demás íconos)
- Commit: `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude` (commit único del Sprint 2, ver el final). Antes eran 3 commits locales que nunca se subieron
- Historia de usuario: el backlog no tiene una historia propia del asistente por voz (Product Backlog del TB2, 2.2.2). Sus herramientas cubren US06 Buscar habitaciones, US12 Solicitar visita, US18 Comparar interesados y US20 Consultar demanda. (US13 es "Reprogramar o cancelar visita": no corresponde)
- Capturas: `capturas/williams/asistente-real-anfitrion-1440.png` y `asistente-real-estudiante-1440.png` (con la API real de Claude)
- Decisiones (lo que te pueden preguntar en la exposición):
  - **La clave nunca llega al navegador.** `chat.js` corre en Netlify y lee `process.env.ANTHROPIC_API_KEY`. Todo lo que está en `js/` lo puede leer cualquiera con F12.
  - **El servidor fija el modelo (`claude-haiku-5-5`), `max_tokens` (2048) y el esfuerzo (`low`).** Si alguien llama a la función desde fuera, no puede usar la clave con un modelo caro ni pedir respuestas enormes. También rechaza lo que no sea POST y las conversaciones de más de 60 mensajes.
  - **Haiku** porque las respuestas se leen en voz alta y la espera se nota: es el modelo más rápido y barato de Claude, y alcanza para buscar habitaciones y resumir perfiles.
  - **Errores de la API REST:** `chat.js` devuelve el estado de error de Claude tal cual (o 502 si no hay conexión, 500 si falta la clave). `agent.js` revisa `response.ok`, todo va en `try/catch` y el chat muestra "No pude conectar con el asistente…". El resto de la app sigue funcionando porque los datos están en `localStorage`.
  - **Ocho herramientas:** `buscar_habitaciones`, `solicitar_visita`, `ver_mis_solicitudes`, `resumir_interesados` y `ver_reportes` desde el 29 nov; `crear_publicacion`, `guardar_preferencias` y `comparar_solicitudes` se sumaron el 1 dic (ver sus entradas). Leen y escriben con el contrato del SPEC (`habitacionId`, `estudianteId`, `estado: "Pendiente"`). Los interesados salen de `rf_visitas`, no de una lista aparte.
  - **Las validaciones están en el código, no en las instrucciones:** sesión, rol, que la habitación exista y esté disponible, que sea del anfitrión, fecha real y no pasada (rechaza 2026-02-30), hora HH:MM y que no haya una visita repetida. El modelo puede equivocarse o dejarse manipular; el código no. Si algo falla, la herramienta devuelve `{ error }` y Claude se lo explica al usuario.
  - **Bucle del agente:** mientras `stop_reason` sea `"tool_use"`, se ejecutan las herramientas y se devuelven **todos** los `tool_result` en un solo mensaje `user`. Tiene un tope de 6 vueltas. Se guarda la respuesta completa de Claude, no solo el texto, porque Haiku 5.5 puede mandar bloques de razonamiento que necesita de vuelta.
  - **`system` y `tools` se arman una sola vez por página:** Claude exige que no cambien entre turnos de la misma conversación.
  - Si la llamada falla a mitad, se deshace ese turno del historial para que no quede una herramienta sin respuesta.
  - **Texto del modelo con `textContent`**, nunca `innerHTML`: un texto con etiquetas no se interpreta como HTML.
  - **Voz:** `webkitSpeechRecognition` en `es-PE` para escuchar y `speechSynthesis` para hablar. Elige una voz `es-PE` (Camila en Edge), si no una latinoamericana (`es-US`, la de Google en Chrome y Android) y si no cualquier español. En `en_US` usa `en-US` y Claude responde en inglés. Solo habla si la pregunta se hizo por voz. Si el navegador no tiene reconocimiento, el botón del micrófono se oculta.
  - **Accesibilidad:** botón con `aria-expanded` y `aria-controls`, lista de mensajes con `role="log"` y `aria-live="polite"`, micrófono con `aria-pressed`, Escape cierra el chat y devuelve el foco al botón, y el foco se ve. Las animaciones respetan `prefers-reduced-motion`.
  - **Estilo con identidad propia:** avatar con chispa sobre verde azulado (`--color-secondary`), burbujas distintas para el usuario, el asistente y los errores, puntos de "escribiendo" y micrófono en rojo que late mientras escucha. Pantalla completa en móvil y panel flotante en escritorio. Solo `var(--…)` de `base.css`.
  - Cuando el asistente guarda una visita, dispara el evento `rf:datos-cambiados` en `document`. Así la pantalla abierta puede repintar su lista sin recargar.
- Validación (Chromium sin ventana, con la API de Claude simulada):
  - [x] Flujo de estudiante: buscar en Surco, pedir visita, visita repetida (rechazada), fecha inválida (rechazada) y herramienta de anfitrión pedida por un estudiante (rechazada)
  - [x] Flujo de anfitrión: resumen de interesados de la habitación 1 y reporte de demanda
  - [x] `rf_visitas` guarda la visita con la forma del contrato y sigue ahí al recargar
  - [x] Petición a Claude: modelo, versión y herramientas correctos, `system` idéntico entre turnos y un solo mensaje con los `tool_result`
  - [x] API caída (502) y sin clave (500): mensaje visible, el chat sigue usable
  - [x] 375 px sin desborde horizontal y 1440 px
  - [x] `en_US`: el título, el botón, el placeholder y el aria-label cambian
  - [x] Teclado: Tab llega al botón, Enter abre con el foco en el campo y Escape cierra con el foco de vuelta
  - [x] La consola no tiene errores del asistente (el único 404 es el favicon de la página de prueba)
  - [x] Probado con la clave real (ver la entrada del 1 de diciembre)
  - [x] Navegador de la exposición y las entrevistas: Google Chrome (no se usará Edge)
  - [x] Montado en la 15 Panel (ver la entrada siguiente)
  - [x] Montado en las pantallas 16 a 19 y en el botón "Resumir con IA" de la 17
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams:** planteó el asistente a partir de la demo del profesor (`proyecto_netlify.zip`) y de la guía del agente, pidió adaptarlo de OpenAI a Claude y al contrato del SPEC, y revisó `chat.js` y `agent.js` sección por sección (el proxy, el bucle y cada herramienta) hasta poder explicarlos.
  - **IA:** escribió el código de `chat.js` y `agent.js` y lo probó en un navegador sin ventana.
- Para el informe: sí

## 2026-11-30 · 15 Panel del anfitrión con datos reales
- Archivos: `pages/anfitrion/panel.html`, `js/anfitrion.js` (nuevo), `css/anfitrion.css`
- Commit: `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude` (commit único del Sprint 2, ver el final)
- Historia de usuario: US16 Actualizar publicación ("Marcar ocupada") (Product Backlog del TB2, 2.2.2). El panel en sí no tiene historia propia; las conclusiones del TB2 ya pedían agregar una para marcar una habitación como ocupada
- Capturas: antes `capturas/williams/antes-15-panel-{1440,375}.png` · después `despues-15-panel-{1440,375}.png`, `-ocupada-1440`, `-vacio-1440`, `-en-us-1440`, `-asistente-{1440,375}`. También quedaron las "antes" de 16 a 19
- Qué cambió respecto al Sprint 1:
  - Los números, la tarjeta de la habitación y el aviso estaban escritos a mano en el HTML. Ahora `panel.html` solo tiene contenedores con `id` y `anfitrion.js` los llena desde `localStorage`, filtrando por el anfitrión de la sesión.
  - "Demanda promedio: Alta" era un dato inventado. Se cambió por **Interesados**, que pide la guía y se calcula con el contrato.
  - Nueva sección **Próximas visitas** (las 5 más cercanas, pendientes o confirmadas).
  - El botón "Marcar ocupada" ya funciona: cambia `disponible` en `rf_habitaciones`, repinta sin recargar, deja el foco en el botón y muestra un toast.
- Decisiones (lo que te pueden preguntar en la exposición):
  - **Indicadores:** activas = habitaciones con `disponible: true`; nuevas = visitas `Pendiente`; interesados = estudiantes **distintos** con visita no cancelada (`new Set(...).size`, una persona con 2 visitas cuenta 1); visitas esta semana = `Pendiente` o `Confirmada` entre hoy y hoy + 6 días. Las fechas `AAAA-MM-DD` se comparan como texto porque ese formato se ordena igual que el calendario.
  - **No se borraron los datos iniciales.** Cada usuario ve solo lo suyo: un anfitrión recién registrado arranca en 0 y ve los estados vacíos ("Aún no publicas habitaciones" con el botón para publicar). Andrea conserva sus datos para la demo y las entrevistas.
  - **Textos de la persona sin `data-i18n`:** el saludo ("Hola, Andrea") lo arma el JS con huecos (`anfitrionTexto`), porque `aplicarIdioma` pondría el texto fijo encima.
  - **`.app-note[hidden] { display: none }`:** `.app-note` tiene `display: flex` y una clase pesa más que la regla del navegador para `[hidden]`, así que el aviso se veía vacío aunque el JS lo ocultara. Clase + atributo pesa más y lo arregla.
  - **Toast con `role="status"` y `aria-live="polite"`:** el lector de pantalla anuncia el cambio sin mover el foco.
  - Si el asistente u otra pestaña cambian los datos, el panel se repinta solo (`rf:datos-cambiados` y `storage`).
  - Sin `auth.js` por ahora: es de Santiago y aún no está en la rama. Sin él la página daría 404 en la consola. Se agrega cuando lo suba; mientras tanto, el panel solo se pinta si hay un anfitrión en sesión.
- Validación (Chromium sin ventana, sesión de Andrea):
  - [x] Indicadores 2 · 4 · 4 · 4 y casos de borde de la función (visita de hoy sí, de ayer no, del día 7 no, rechazada no, persona repetida cuenta 1)
  - [x] Marcar ocupada: baja a 1 activa, se guarda en `rf_habitaciones`, sigue al recargar, foco en el botón y toast visible
  - [x] Anfitrión nuevo: todo en 0, estados vacíos y sin el aviso
  - [x] `en_US`: saludo, resumen, etiquetas, tarjetas, fechas ("Sat, Dec 5") y aviso
  - [x] 375 px sin desborde y 1440 px
  - [x] Teclado: Tab recorre menú, tarjetas, botones y aviso con el foco visible
  - [x] Asistente montado: botón visible, bienvenida del anfitrión, foco en el campo, Escape cierra (375 y 1440)
  - [x] Consola sin errores de la pantalla (el único 404 es `favicon.ico`, que el proyecto no tiene)
  - [x] `data-i18n` en los enlaces del menú, el de escritorio y el móvil, en las 6 pantallas del anfitrión (hecho después, el 1 dic)
  - [x] `auth.js` agregado en las 6 pantallas del anfitrión (hecho el 1 dic). El archivo es de Santiago y llega con su PR #7
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams escribió:** la función `panelCalcularIndicadores` (las 4 cuentas con `filter`, `map`, `Set` y comparación de fechas), todos los cambios de `panel.html` (contenedores con `id`, `data-i18n`, secciones, aviso, toast, scripts) y la regla `.app-note[hidden]`.
  - **IA:** escribió el resto de `anfitrion.js` para esta pantalla (textos, ayudantes, tarjetas, visitas, aviso y toast) y los estilos nuevos; revisó cada intento de Williams y señaló los errores (comillas en `"Pendiente"`, `const` dentro del `return`, `h`/`v` mezclados, `.size`, `!==`, scripts fuera del `<body>`) sin darle la solución; probó la pantalla.
- Para el informe: sí

## 2026-12-01 · 18 Solicitudes con filtros y aceptar o rechazar
- Archivos: `pages/anfitrion/solicitudes.html`, `js/anfitrion.js`, `css/anfitrion.css`
- Commit: `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude` (commit único del Sprint 2, ver el final)
- Historia de usuario: US19 Gestionar solicitudes de visita (Product Backlog del TB2, 2.2.2)
- Capturas: antes `capturas/williams/antes-18-solicitudes-{1440,375}.png` · después `despues-18-solicitudes-{1440,375}.png`
- Qué cambió respecto al Sprint 1:
  - Las 3 tarjetas escritas a mano (con fechas de septiembre) se reemplazaron por las visitas reales de `rf_visitas` a las habitaciones del anfitrión.
  - Los chips filtran de verdad (Pendientes, Confirmadas, Rechazadas, Todas) y muestran cuántas hay de cada una.
  - Aceptar y Rechazar ahora son `<button>` (antes eran enlaces a `#`): cambian `estado` a `"Confirmada"` o `"Rechazada"`, repintan sin recargar y muestran un toast.
  - Se quitaron "Compatibilidad %" (dato inventado, el contrato no lo tiene) y "Proponer otro horario" (no hay dónde guardar la contrapropuesta).
    → **Actualizado el 1 dic:** la compatibilidad volvió, pero **calculada** con las reglas de la habitación y las preferencias del estudiante (ver "Compatibilidad, Mis publicaciones…"). Pasó de dato inventado a dato calculado.
  - La nota decía que el estudiante recibe un correo; la app no envía correos, así que ahora dice lo que sí pasa.
- Decisiones (lo que te pueden preguntar en la exposición):
  - **`solicitudesCambiarEstado` valida 3 cosas antes de guardar:** que la visita exista, que sea de una habitación del anfitrión (`.some`) y que siga `Pendiente`. La tercera evita que un doble clic o una segunda pestaña rechacen una visita ya confirmada.
  - **El `value` de los radios es el estado del contrato** (`Pendiente`, en singular), así el filtro compara directo con `visita.estado`.
  - **Foco:** al responder, la tarjeta puede salir del filtro; el foco pasa a la siguiente tarjeta o al chip elegido para que el teclado no se pierda.
  - `.chip__count` con margen: el chip es `inline-flex` y en flex el espacio entre dos `span` desaparece.
- Validación (Chromium sin ventana, sesión de Andrea):
  - [x] Al abrir: `Pendientes 4 · Confirmadas 0 · Rechazadas 0 · Todas 4`
  - [x] Aceptar: `3 · 1 · 0 · 4`, toast y foco en la siguiente tarjeta; rechazar: `2 · 1 · 1 · 4`
  - [x] Filtro Confirmadas: la tarjeta aparece sin botones
  - [x] `rf_visitas` guarda los estados y siguen al recargar
  - [x] Visita de otro anfitrión y visita ya confirmada: la función devuelve `null` y no cambia nada
  - [x] 375 px sin desborde y 1440 px · consola sin errores
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams escribió:** la mayor parte del HTML (título, resumen, filtros, lista vacía, toast, asistente y scripts) y el `value` de los radios con el estado del contrato.
  - **IA:** corrigió el tipeo `peddientes` y el `label` cerrado antes de tiempo; escribió el pintado de tarjetas, conteos, foco y toast, y `solicitudesFiltrar` y `solicitudesCambiarEstado` a pedido de Williams, explicándolas línea por línea; probó la pantalla.
- Para el informe: sí

## 2026-12-01 · 17 Interesados con comparación y "Resumir con IA"
- Archivos: `pages/anfitrion/interesados.html`, `js/anfitrion.js`, `js/agent.js`, `css/anfitrion.css`
- Commit: `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude` (commit único del Sprint 2, ver el final)
- Historia de usuario: US17 Revisar interesado y US18 Comparar interesados (Product Backlog del TB2, 2.2.2)
- Capturas: antes `capturas/williams/antes-17-interesados-{1440,375}.png` · después `despues-17-interesados-{1440,375}.png`
- Qué cambió respecto al Sprint 1:
  - Las 3 tarjetas y la tabla escritas a mano se reemplazaron por los estudiantes con visita a la habitación (`?id=` en la URL, el mismo enlace que usa el panel).
  - La tabla compara los perfiles marcados con las preferencias reales del contrato: descanso, limpieza, ruido, visitas y mascotas, más horario, verificación y la fecha de su visita.
  - Se quitó "Compatibilidad %": era un número inventado y el contrato no lo tiene.
    → **Actualizado el 1 dic:** volvió calculada con las reglas (ver "Compatibilidad, Mis publicaciones…").
  - "Elegir candidato" no hacía nada y el contrato no tiene dónde guardar un inquilino elegido: ahora es "Responder solicitudes" y lleva a la 18.
  - Botón nuevo **"Resumir con IA"**: abre el asistente y le pide un resumen de los interesados de esa habitación.
- Decisiones (lo que te pueden preguntar en la exposición):
  - **Interesados = visitas no canceladas a esa habitación, una por persona** (un `Set` de `estudianteId` descarta la segunda visita de la misma persona). Así lo pide el SPEC: los interesados no se guardan aparte.
  - **Comunicación entre archivos con un evento:** `anfitrion.js` dispara `rf:preguntar-asistente` y `agent.js` lo escucha, abre el chat y manda la pregunta. Ninguno de los dos toca el código interno del otro.
  - **Mínimo 2 perfiles para comparar:** con menos, la tabla se oculta y un texto con `aria-live` dice cuántos faltan. Al abrir se marcan los 2 primeros para que la tabla no arranque vacía.
  - **Las casillas se vuelven a crear al repintar:** la selección se guarda en un `Set` aparte y el foco vuelve a la casilla tocada.
  - Las preferencias se guardan como códigos (`"antes-23"`) y se traducen al mostrarlas, en español e inglés.
- Validación (Chromium sin ventana, sesión de Andrea):
  - [x] `?id=1`: 4 interesados ordenados por fecha, María y Lucía marcadas y comparadas
  - [x] Marcar a Camila: 3 columnas, foco en su casilla · dejar 1: la tabla se oculta y aparece el aviso
  - [x] Resumir con IA: el chat se abre y envía la pregunta con el título y el id de la habitación
  - [x] `?id=3` sin visitas: estado vacío y sin botón de IA
  - [x] 375 px sin desborde y 1440 px · consola sin errores
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams escribió:** la función `interesadosVisitasDe` (`filter` con `&&` y `!==`, y `sort` con `localeCompare`), corrigiendo sus propios errores (`fliter`, `sort()` sin comparación, el resultado de `filter` no devuelto) a partir de las observaciones de la IA.
  - **IA:** escribió el HTML, las tarjetas, la tabla, los textos, el evento con el asistente y los estilos; probó la pantalla.
- Para el informe: sí

## 2026-12-01 · 19 Reportes con datos reales
- Archivos: `pages/anfitrion/reportes.html`, `js/anfitrion.js`, `css/anfitrion.css`
- Historia de usuario: US20 Consultar demanda (Product Backlog del TB2, 2.2.2)
- Capturas: antes `capturas/williams/antes-19-reportes-{1440,375}.png` · después `despues-19-reportes-{1440,375}.png`
- Qué cambió respecto al Sprint 1:
  - Se quitaron los números inventados: el contrato no guarda vistas, búsquedas ni la fecha en que se pidió una visita. Por eso tampoco queda el selector de 7 días, 30 días y 3 meses.
  - Ahora los 4 indicadores son: solicitudes a tus habitaciones, visitas confirmadas, guardados en favoritos (`rf_favoritos`) y solicitudes en toda la plataforma.
    → **Reemplazado el 1 dic:** el profesor dijo que repetían el panel; se quitaron y la 19 se rediseñó con el mapa (ver "Compatibilidad, Mis publicaciones, Reportes con mapa…").
  - Las barras muestran las **solicitudes por distrito**. El alto de cada una lo calcula el JS con la variable CSS `--alto` (porcentaje respecto al distrito con más solicitudes), en vez de las 6 clases fijas `.bars__bar--s1…s6`.
  - La tabla muestra, por distrito, las solicitudes, el precio promedio publicado y el precio del anfitrión.
  - El aviso compara la habitación con más solicitudes con el promedio de su distrito ("6 % bajo el precio promedio de Santiago de Surco").
  - Botón **"Preguntar a la IA"**: el asistente responde con la herramienta `ver_reportes`.
- Decisiones:
  - **Conteo con un objeto:** `reportesContarPorDistrito` recorre las visitas con `forEach`, busca su habitación con `find` y suma con `conteo[distrito] = (conteo[distrito] ?? 0) + 1`. `??` usa 0 la primera vez que aparece un distrito.
  - **Las canceladas no cuentan** como demanda.
  - **Cada barra tiene un `aria-label`** ("Santiago de Surco: 5 solicitudes"), y el número, la barra y la etiqueta van con `aria-hidden`, así el lector de pantalla lee la frase completa una sola vez.
- Validación (Chromium sin ventana):
  - [x] Andrea `4 · 0 · 2 · 5`, Surco 5 y San Borja 0, aviso "6 % bajo"
  - [x] Jorge `1 · 1 · 1 · 5`, aviso "6 % sobre"
  - [x] Anfitrión nuevo en inglés: `0 · 0 · 0 · 5`, sin aviso
  - [x] "Preguntar a la IA" abre el chat con la pregunta
  - [x] 375 px sin desborde · consola sin errores
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams escribió:** el inicio de `reportesContarPorDistrito` (el `forEach` y el `find`) y decidió quitar los datos que no se pueden calcular.
  - **IA:** terminó la función a su pedido, escribió el resto de la pantalla (barras, tabla y aviso) y la probó.
- Para el informe: sí

## 2026-12-01 · Asistente: publicar con foto, entrevista de perfil, voz continua y recorte del historial
- Archivos: `js/agent.js`, `css/asistente.css`, `js/anfitrion.js`, `css/anfitrion.css`, `img/icon-image-plus.svg`, `img/icon-rotate-ccw.svg` (nuevos, estilo Lucide)
- Historia de usuario: US14 Publicar habitación y US15 Generar descripción con IA (publicar con foto); US05 Registrar preferencias de convivencia (entrevista) (Product Backlog del TB2, 2.2.2)
- Capturas (API real de Claude): `asistente-real-foto-adjunta-1440`, `asistente-real-publicar-con-foto-1440`, `asistente-real-entrevista-anfitrion-1440`, `asistente-real-entrevista-voz-1440`, `despues-17-interesados-con-reglas-1440`
- Qué se agregó:
  - **Publicar con foto (`crear_publicacion`, solo anfitriones):** el anfitrión adjunta una foto con el botón de imagen y dice los datos. Claude **mira la foto** (va como bloque `image` en el mensaje), propone la descripción y los servicios que se ven, repite los datos y, solo cuando el anfitrión confirma, crea la habitación en `rf_habitaciones` con esa foto. La foto se achica a 960 px en JPEG antes de enviarla, para que pese poco en la API y quepa en `localStorage`.
  - **Entrevista en vez de formulario (`guardar_preferencias`):** "Entrevístame para completar mi perfil". La IA pregunta como una conversación (una o dos preguntas por turno), no repite lo que ya le contaron, convierte las respuestas a los valores del contrato (`antes-23`, `2-semana`…), resume y guarda **solo si el usuario confirma**. Al estudiante le pregunta por sus hábitos; al anfitrión, por lo que espera de su inquilino.
  - **Las reglas del anfitrión aparecen en la 17:** la tabla de comparación suma la columna "Lo que pides" al lado de cada candidato.
  - **Voz continua:** si preguntas por voz, el asistente responde en voz alta y vuelve a escuchar solo, así la entrevista se hace hablando sin tocar nada. Se detiene si pulsas el micrófono, si no dices nada, si escribes o si cierras el chat.
  - **Recorte del historial:** antes de cada pregunta nueva, las 3 últimas preguntas van completas y de las 5 anteriores solo va el texto. Las fotos y el razonamiento de turnos ya terminados se quitan. En la prueba, la foto pesó 42 KB solo en su propio turno; en los siguientes, cada llamada envió de 6 a 9 KB.
  - Botón **"Empezar una conversación nueva"** en la cabecera y **sugerencias** según el rol debajo de la bienvenida.
- Decisiones:
  - **El código valida lo que propone el modelo:** título de al menos 5 letras, precio entre S/ 100 y S/ 10 000, minutos entre 1 y 180, preferencias solo con los valores del contrato (si no, devuelve `{ error }` y la IA vuelve a preguntar), horario HH:MM–HH:MM y rol anfitrión para publicar.
  - **La foto se queda en el navegador, no en el historial:** el chat guarda la última foto enviada y `crear_publicacion` la toma de ahí. Claude solo la ve en el turno en que se envió.
  - **Por qué se quitan el razonamiento y las fotos de los turnos viejos:** las instrucciones y las herramientas no cambian, y el historial solo pierde turnos que ya terminaron. Así ninguna llamada queda con una herramienta a medias.
- Validación con la **API real** (Claude Haiku 5.5, 15 llamadas, unos 51 mil tokens de entrada y 3,5 mil de salida, de 0,6 a 3,4 s cada una):
  - [x] Foto + datos → Claude describió la foto ("cama individual, escritorio, estantería con libros, ventana con cortinas claras"), pidió confirmación y, tras el "sí", la habitación apareció en el panel con la foto
  - [x] Entrevista de la anfitriona → `{ descanso: "antes-23", visitas: "ocasionales", limpieza: "semanal", ruido: "bajo", mascotas: "sin" }` y la columna "Lo que pides" en la 17
  - [x] Entrevista de María **por voz** (micrófono y parlante simulados): 4 respuestas habladas en `es-PE`, la conversación siguió sola y guardó preferencias, horario `07:00–22:00` y "sobre mí"
  - [x] Pregunta escrita después de la de voz: respondió en texto y no habló
  - [x] El estudiante no ve el botón de foto · consola sin errores
  - [x] Navegador de la exposición y las entrevistas: Google Chrome (no se usará Edge)
- Propuesta para el SPEC (archivo compartido: avisar al equipo):
  - ⚠️ Sigue como propuesta: `imagen` puede ser una data URL (`"data:image/jpeg;base64,…"`) cuando la habitación se publicó con foto desde el asistente. Quien pinte habitaciones debe usar `imagen.startsWith("data:") ? imagen : ruta + imagen` (ver `anfitrionSrcImagen`).
  - ✅ **Ya está en el SPEC (1 dic):** un anfitrión puede tener `preferencias` (lo que espera de su roomie) en vez de `null`.
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams:** propuso las cuatro mejoras y qué debía hacer cada una: publicar con una foto que la IA vea, una entrevista por voz en vez del formulario de hábitos (para estudiante y anfitrión), que la conversación siga por voz y recortar el historial para no mandar una conversación enorme.
  - **IA:** las implementó en `agent.js` y las probó con la API real.
- Para el informe: sí

## 2026-12-01 · 16 Publicación: crear y editar habitaciones
- Archivos: `pages/anfitrion/publicacion.html`, `js/anfitrion.js` (sección `16 Publicación`), `css/anfitrion.css`
- Historia de usuario: US14 Publicar habitación, US16 Actualizar publicación y US15 Generar descripción con IA ("Escribir con IA") (Product Backlog del TB2, 2.2.2)
- Capturas: `capturas/williams/despues-16-publicacion-1440.png` y `-375.png`
- Qué cambió:
  - El formulario tenía datos escritos a mano y el botón "Continuar" era un enlace al panel. Ahora crea una habitación en `rf_habitaciones` con el `anfitrionId` de la sesión, o edita la que llega en `?id=` (el enlace "Editar" del panel).
  - Los campos son los del contrato: título, distrito, precio, minutos, campus, servicios, descripción y foto. Se quitaron "Ubicación aproximada", "Habitaciones" y "Reglas" porque el contrato no los guarda (las reglas del anfitrión se cuentan al asistente).
    → **Actualizado el 1 dic:** las reglas volvieron a la 16 y ahora sí están en el contrato (ver "Compatibilidad, Mis publicaciones…" y "Datos de prueba y regla de convivencia").
  - Valida con `validacion.js` de Santiago (`validarFormulario`): mensaje bajo cada campo, `aria-invalid` y foco en el primer error. El borde rojo ya no aparece al cargar la página.
  - Foto opcional, achicada a 960 px como en el chat. Días de visita con los chips Lu a Do. Casilla "Publicación activa" para pausar. Toast al guardar.
  - "Escribir con IA" manda los datos del formulario al asistente para que proponga la descripción.
- Decisiones:
  - Después de crear, la URL pasa a `?id=` para que un segundo clic guarde cambios en vez de duplicar la habitación.
  - Una habitación ajena en `?id=` no se puede editar: aparece un aviso y el formulario queda para crear una nueva.
- Validación (Chromium sin ventana, con `validacion.js` y `auth.js` de la rama de Santiago):
  - [x] Vacío: 4 errores bajo los campos y el foco en el título · precio 50: "El valor está fuera del rango permitido"
  - [x] Crear con foto, servicios y días: toast, la URL pasa a `?id=` y el título a "Editar publicación"; la habitación queda en `rf_habitaciones` con `dias` y la foto
  - [x] Segundo guardado: edita (siguen siendo 5 habitaciones) y la pausa queda en `disponible: false`
  - [x] `?id=1` carga los datos de Andrea · `?id=2` (de Jorge) muestra el aviso y deja crear
  - [x] "Escribir con IA" manda la pregunta al asistente · inglés · 375 px sin desborde · consola sin errores
  - [x] Sin sesión, `auth.js` manda al login
- Propuesta para el SPEC: los días de visita se guardan como `dias: ["lu", "sa"]` en la habitación; el contrato no tenía ese dato.
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams:** pidió la pantalla con la validación compartida de Santiago y revisó el resultado.
  - **IA:** escribió el HTML, la lógica y los estilos, y la probó en un navegador sin ventana.
- Para el informe: sí

## 2026-12-01 · Ajustes después de probar con `netlify dev`
- Archivos: `js/anfitrion.js`, `js/agent.js`, `css/asistente.css`, las 5 páginas de `pages/anfitrion/`
- Qué se vio al probar: sin sesión iniciada las pantallas quedaban vacías, los botones no respondían y el micrófono no hacía nada visible.
- Cambios:
  - **Usuario de ejemplo sin sesión:** en las pantallas del anfitrión se usa a Andrea (id 2 de `datos.js`), y el asistente usa a Andrea o a María según la sección, igual que Jeremy en las suyas. Con `auth.js` integrado, sin sesión se va al login.
  - **"Ayuda" abre el asistente** (antes era un enlace a `#`). Mejora la heurística 10, ayuda y documentación.
  - **Errores del micrófono visibles:** si el navegador no trae el servicio de voz (Chromium, Brave) o no hay micrófono, el chat lo dice en vez de quedarse callado.
  - El botón flotante del asistente ya no tapa "Guardar cambios".
  - **Botón de altavoz** en la cabecera del chat para que responda solo por escrito (`aria-pressed`), y la voz habla un 25 % más rápido (`rate = 1.25`): en Chrome se sentía lenta.
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams:** probó la aplicación con `netlify dev` y en Google Chrome, grabó lo que fallaba, pidió datos de ejemplo visibles, un botón para silenciar la voz y que hable más rápido.
  - **IA:** encontró la causa (no había sesión) e hizo los cambios.
- Para el informe: sí

## 2026-12-01 · Compatibilidad, Mis publicaciones, Reportes con mapa y menú de cuenta
- Archivos: `pages/anfitrion/publicacion.html`, `publicaciones.html` (nuevo), `solicitudes.html`, `interesados.html`, `reportes.html`, `js/anfitrion.js`, `js/agent.js`, `css/anfitrion.css`, `netlify/functions/mapa.js` (nuevo), íconos nuevos en `img/`
- Commit: `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude` (commit único del Sprint 2, ver el final)
- Historia de usuario: US18 Comparar interesados (compatibilidad), US16 Actualizar publicación (Mis publicaciones: editar y pausar) y US20 Consultar demanda (Reportes con mapa) (Product Backlog del TB2, 2.2.2)

**Qué se hizo**
- **Reglas de convivencia en la 16:** cinco listas (descanso, visitas, limpieza, ruido, mascotas) con los mismos valores que las preferencias del estudiante, «¿Vives en la casa?» (sí, busco roomie / no, solo alquilo) y «Otras reglas». Se guardan en `habitacion.reglas`, `anfitrionVive` y `otrasReglas`.
  - → **Actualizado el 1 dic:** ahora sigue la regla del SPEC (ver "Datos de prueba, regla de convivencia…").
- **Compatibilidad en 18 y 17:** cada solicitud muestra «N % compatible» (verde ≥ 80, ámbar ≥ 60, rojo debajo) y en qué reglas encaja. Usa la misma regla que `calcularCompatibilidad` de Jeremy, así el estudiante y el anfitrión ven el mismo número. Avatar con iniciales, porque el contrato no guarda fotos de personas.
- **Asistente, herramienta `comparar_solicitudes`:** ordena las solicitudes por compatibilidad. El porcentaje lo calcula el código; Claude solo lo explica. Botón «¿Cuál me conviene?» en Solicitudes.
- **`ver_reportes` separa lo tuyo del mercado:** antes decía «Tienes 5 solicitudes» cuando eran de toda la plataforma.
- **Voz:** «S/ 980» se leía «S 980»; ahora se lee «980 soles» (solo la voz, el texto no cambia).
- **Mis publicaciones (`publicaciones.html`):** tarjetas con foto, precio, solicitudes, por responder, reglas como etiquetas, Editar, Ver interesados y Pausar/Activar. Botón «Crear publicación». El menú «Publicaciones» lleva aquí.
- **Menú de la cuenta:** botón con iniciales y nombre; muestra nombre y correo, Mis publicaciones, Crear publicación y **Cerrar sesión** (`data-logout`, lo atiende `auth.js` de Santiago). Se cierra con Escape o clic fuera.
- **19 Reportes rediseñado:** se quitaron las 4 tarjetas que el profesor dijo que repetían el panel. Ahora: mapa, solicitudes por distrito, «Qué precio buscan» por rango, y «Tus habitaciones frente al mercado» con una regla de precio (tú frente al promedio del distrito).
- **Mapa con Google Maps JavaScript API:** proyecto `ihc-roomfinder` en Google Cloud. La clave va en `.env` como `GOOGLE_MAPS_KEY` y la entrega `netlify/functions/mapa.js`; está restringida a `localhost:8888`, `localhost:8899` y `*.netlify.app`. Pinta las habitaciones (azul las tuyas, gris las demás) en el centro de su distrito y 9 universidades (UPC ×4, UPN, U. de Lima, PUCP, UNMSM, USIL). Coordenadas aproximadas.

**Validación** (Playwright y API real, con los datos anteriores a la entrada "Datos de prueba…"):
  - [x] Reglas que se guardan y recalculan la compatibilidad (María 100 %, Lucía 80 % al cambiar mascotas)
  - [x] Pausar y filtrar en Mis publicaciones
  - [x] Menú de la cuenta y cerrar sesión
  - [x] Mapa con 13 marcadores, sin errores
  - [x] 375 px sin desborde · inglés
  - [x] API real: «¿Cuál me conviene?» recomendó a María (100 %) y explicó por qué Diego y Camila encajan poco
  - [ ] Paso del despliegue: Williams carga **sus propias claves** en las variables de entorno de Netlify, `ANTHROPIC_API_KEY` (asistente) y `GOOGLE_MAPS_KEY` (mapa). No van en el repositorio: el sitio las lee en el servidor (`chat.js` y `mapa.js`)

**IA usada**
- **Williams:** probó con Chrome y pidió botón para silenciar y voz más rápida; detectó que decía «S» en vez de «soles»; pidió Mis publicaciones, cerrar sesión, imágenes de las personas y otro diseño de Reportes (observación del profesor); propuso la compatibilidad entre los hábitos del estudiante y las reglas del anfitrión para elegir la mejor solicitud con la IA (lo que el grupo había planteado en el documento); pidió el mapa de Google con habitaciones y universidades.
- **IA (Claude Code):** escribió el código y los estilos, creó el proyecto de Google Cloud con la clave restringida desde el navegador de Williams, y probó todo con Playwright y la API real.

**Capturas:** `despues-publicaciones-{1440,375}.png`, `despues-menu-usuario-1440.png`, `despues-16-publicacion-reglas-1440.png`, `despues-18-solicitudes-compat-1440.png`, `despues-19-reportes-mapa-1440.png`, `despues-19-mapa-1440.png`, `despues-19-reportes-375.png`, `asistente-real-compatibilidad-1440.png`.

**Para el SPEC:**
  - ✅ **Ya está en el SPEC (1 dic):** `habitacion.reglas` y `habitacion.anfitrionVive`, con la regla `reglasDe` (ver la entrada siguiente).
  - ⚠️ Sigue como propuesta: `habitacion.otrasReglas` y `habitacion.dias`.
  - Se le pidió a Jeremy cambiar su `REGLAS_HABITACION` fija por `reglasDe`, en un comentario en su PR #8 (1 dic).

- Para el informe: sí

## 2026-12-01 · Datos de prueba, regla de convivencia y guion de entrevistas
- Archivos: `js/datos.js` y `SPEC.md` (los dos compartidos: avisar al grupo), `js/anfitrion.js`, `js/agent.js`, `pages/anfitrion/publicacion.html`, `docs/sprint2/informe/williams/validacion-guion.md`
- Historia de usuario: US05 Registrar preferencias de convivencia y US18 Comparar interesados (Product Backlog del TB2, 2.2.2)
- Commit: `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude` (commit único del Sprint 2, ver el final)
- Qué se hizo:
  - **Datos nuevos en `datos.js`** (solo se agregaron, no se cambió nada de lo que había):
    - Habitaciones 5 a 8, todas de Jorge. La 5 (Surco, S/ 890) es la única que cumple la tarea del guion; la 6 (Surco, S/ 870, no disponible), la 7 (Surco, S/ 920) y la 8 (La Molina, S/ 750) sirven para ver si los filtros y el asistente descartan bien.
    - Estudiante 7, Renzo Paredes, con el perfil vacío y una visita a la habitación 1: sirve para ver si la tabla y la IA dicen "sin dato" en vez de inventar.
  - **Regla de convivencia en el SPEC.** Si el anfitrión vive en la casa (`anfitrionVive: true`, busca roomie), las reglas son las `preferencias` de su perfil: una persona tiene una sola forma de convivir, en todas sus publicaciones. Si solo alquila (`false`), cada habitación trae sus `reglas`, porque puede tener varias en lugares distintos. Todas las pantallas leen las reglas con la misma función `reglasDe`.
  - En `datos.js`: las 8 habitaciones llevan `anfitrionVive` y `reglas` (la 1, la 2 y la 4 con los mismos valores que `REGLAS_HABITACION` de Jeremy). La 3 es el ejemplo del caso roomie: Andrea vive ahí, `reglas: null`, y Andrea tiene `preferencias`.
  - **Guion de entrevistas** para los 6 entrevistados, con las tareas que comparan el formulario con el asistente.
- Decisiones (lo que te pueden preguntar en la exposición):
  - **La tarea del estudiante no tenía solución:** no había ninguna habitación en Surco por menos de S/ 900, y las 4 cuentas de estudiante ya tenían una visita en la habitación 1, que el asistente rechaza por repetida. Por eso se agregó la 5 en lugar de cambiar la tarea.
  - **Hay que reiniciar los datos entre los dos caminos de cada entrevista:** si no, la visita pedida con el formulario hace que el asistente rechace la segunda.
- **Regla aplicada en el código:**
  - `anfitrionReglasDe` (`anfitrion.js`) y `asistenteReglasDe` (`agent.js`) siguen `reglasDe` del SPEC. Se borraron las tablas fijas de reglas por `id`.
  - 16 Publicación: con «Sí, busco roomie» aparece un aviso, las listas se llenan con las reglas del perfil y, al guardar, van al perfil del anfitrión (`preferencias`) y la habitación queda con `reglas: null`. Con «No, solo alquilo» se guardan en la habitación.
  - «Escribir con IA» manda también si vive en la casa y las reglas.
  - `crear_publicacion` pide `anfitrion_vive` y `reglas`. El código valida: si solo alquila, las reglas son obligatorias; si vive en la casa y su perfil aún no tiene reglas, devuelve un error para que la IA se las pregunte; los valores tienen que ser los del contrato.
- ⚠️ Los números de validación de las entradas anteriores (panel `2 · 4 · 4 · 4`, solicitudes `4`, interesados `4`, reportes `4 · 0 · 2 · 5`) eran ciertos con los datos de antes. Con Renzo, Andrea tiene 5 interesados. Hay que repetir las capturas que muestran esos números si van al informe.
- Validación:
  - [x] `datos.js` carga en Node: 7 usuarios, 8 habitaciones y 6 visitas
  - [x] `node --check` de `agent.js` y `anfitrion.js` sin errores
  - [x] Chromium sin ventana contra `netlify dev`, con `localStorage` limpio:
    - Habitación 1 con sus propias reglas; habitación 3 con las del perfil de Andrea
    - 16 con «Sí, busco roomie»: aparece el aviso, las listas se llenan desde el perfil y, al guardar, la habitación queda con `reglas: null` y el perfil cambia (mascotas «tiene»), y la 3 también, porque comparte el perfil
    - «Escribir con IA» incluye «¿Vivo en la casa?» y las 5 reglas
    - `crear_publicacion`: si alquila sin reglas → error; con reglas → se guardan en la habitación; con un valor inválido → error; si vive → `reglas: null` y usa el perfil
    - 17 `?id=1` muestra a los 5 interesados, Renzo incluido
    - Consola: solo los 404 de `auth.js` y `validacion.js` (son de Santiago, PR #7, sin merge) y el error del mapa por el puerto (ver abajo)
  - Nota para probar en local: la clave de Maps solo permite `localhost:8888` y `8899`. Si `netlify dev` toma otro puerto (en la prueba tomó el 33249), el mapa da `RefererNotAllowedMapError`. Por eso se usa `npx netlify dev --port 8888`. En Netlify no pasa, porque la clave permite `*.netlify.app`
- IA usada: Claude Code (Claude Opus 5.5)
  - **Williams:** decidió no usar Edge (todo en Chrome); propuso que las reglas de convivencia dependan de si el anfitrión vive en la casa (roomie) o solo alquila, y pidió más datos para ver mejor cómo se comporta la app.
  - **IA:** encontró que la tarea del guion no tenía solución con los datos, escribió los datos nuevos, el cambio del SPEC, el guion y la regla en `anfitrion.js`, `publicacion.html` y `agent.js`; buscó los números de historia en el Product Backlog del TB2.
- Para el informe: sí

## Commit único del Sprint 2
- `048dc75` `feat(anfitrion): pantallas 15 a 19 con datos reales y asistente con Claude`, subido a `origin/feature/s2-anfitrion` el 1 dic.
- Junta los 5 commits locales que nunca se subieron y todo lo que vino después: código, `SPEC.md`, `datos.js`, capturas, avance e informe. `.env` no se subió (está en `.gitignore`).
