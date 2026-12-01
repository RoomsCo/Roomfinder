# 6.1 Evaluación heurística · 01 Landing y Términos de Servicio · Carlos

Criterio del README: las 10 heurísticas de Nielsen con Sí o No sobre lo implementado. Un **No** significa que el
problema estaba en la versión de `develop` (antes del Sprint 2) y se corrigió; por cada No van la corrección y las
capturas antes y después.

Capturas en `docs/sprint2/capturas/carlos/` (`landing-antes-<ancho>.png`, `landing-despues-<ancho>.png`,
`landing-menu-movil-despues-375.png` y `terminos-despues-<ancho>.png`).

| # | Heurística | ¿Se cumple? | Evidencia o corrección |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | **No** (corregido) | Ver corrección 1 |
| 2 | Coincidencia entre el sistema y el mundo real | Sí | Lenguaje del estudiante limeño: "minutos al campus", "reglas de convivencia", "campus UPC", distritos de Lima en los testimonios |
| 3 | Control y libertad del usuario | **No** (corregido) | Ver corrección 2 |
| 4 | Consistencia y estándares | **No** (corregido) | Ver corrección 3 |
| 5 | Prevención de errores | Sí | El formulario de novedades valida el correo y la opción antes de guardar (`validacion.js`) y no duplica un correo que ya está en la lista |
| 6 | Reconocer antes que recordar | Sí | El botón de idioma muestra las dos opciones (ES y EN) y marca la activa; el menú móvil lista las secciones con su nombre |
| 7 | Flexibilidad y eficiencia de uso | Sí | Enlace "Saltar al contenido" para teclado, navegación por anclas a cada sección y cabecera fija con los accesos a crear cuenta e iniciar sesión |
| 8 | Diseño estético y minimalista | **No** (corregido) | Ver corrección 4 |
| 9 | Ayudar a reconocer, diagnosticar y recuperarse de errores | Sí | Errores debajo de cada campo con `aria-describedby` y `aria-invalid` ("Escribe un correo válido, por ejemplo nombre@upc.edu.pe."), foco en el primer error y mensaje si el navegador no puede guardar |
| 10 | Ayuda y documentación | **No** (corregido) | Ver corrección 3: "Ayuda" lleva a "Cómo funciona" y los Términos de Servicio explican datos, asistente con IA y responsabilidades |

## Corrección 1 · Heurística 1 (visibilidad del estado) · captación de interesados

- **Problema:** la landing no tenía forma de dejar un contacto y, si la hubiera tenido, no había respuesta del sistema.
- **Corrección:** formulario "¿Todavía no buscas? Te avisamos" (`index.html#novedades`, `js/landing.js`). Al enviar,
  el botón muestra "Guardando…", el correo se guarda en `rf_interesados_landing` y aparece "Listo. Te avisaremos a
  {correo} cuando haya novedades." en una región `role="status"` con `aria-live="polite"`. Si el correo ya estaba,
  lo dice.
- **Antes:** `landing-antes-1440.png` y `landing-antes-375.png` (no hay formulario)
- **Después:** `landing-despues-1440.png` y `landing-despues-375.png` (sección verde al final)

## Corrección 2 · Heurística 3 (control y libertad) · menú móvil

- **Problema:** en móvil el botón de menú era un `<a href="#">` que no abría nada: no había forma de llegar a las
  secciones ni de cambiar de idioma.
- **Corrección:** botón real con `aria-expanded` y `aria-controls`. Abre y cierra el menú, se cierra al elegir una
  sección o con Escape (y devuelve el foco al botón), y su etiqueta cambia entre "Abrir menú" y "Cerrar menú".
- **Antes:** `landing-antes-375.png` (solo el ícono)
- **Después:** `landing-menu-movil-despues-375.png`

## Corrección 3 · Heurísticas 4 y 10 (consistencia, ayuda) · enlaces del pie y Términos

- **Problema:** Términos, Privacidad, Contacto, Ayuda y los dos botones de idioma apuntaban a `#` y no hacían nada,
  y no existía la página de Términos de Servicio que enlazan las demás pantallas.
- **Corrección:** `terminos.html` con el estilo de la landing (aceptación, privacidad, asistente con IA,
  responsabilidades de estudiante y anfitrión, verificación, compromiso ético según ACM/IEEE y CIP, y contacto).
  En el pie: Términos de Servicio → `terminos.html`, Privacidad → `terminos.html#privacidad`, Contacto → el formulario
  de novedades, Ayuda → "Cómo funciona". Los botones de idioma cambian entre `es_419` y `en_US`. Quedan 0 enlaces a `#`.
- **Antes:** `landing-antes-1440.png` (pie)
- **Después:** `landing-despues-1440.png` (pie) y `terminos-despues-1440.png` / `terminos-despues-375.png`

## Corrección 4 · Heurística 8 (diseño estético y minimalista) · hero y cifras

Observación del profesor en el TB3: el estilo era muy simple e igual en toda la app.

- **Problema:** el hero repartía el peso entre dos botones iguales y una foto pequeña; las cifras de confianza se
  perdían en cajas grises del mismo tamaño que el resto.
- **Corrección** (`css/landing.css`, solo con variables de `base.css`):
  - Foto a todo el ancho como protagonista y el texto en un panel encima, con un titular más corto (56 px en escritorio).
  - Un solo CTA principal ("Busco habitación"); publicar pasa a un enlace secundario.
  - Cifras en una franja oscura propia, con números de 56 px y separadores.
  - Secciones que alternan blanco y gris cálido, tarjetas con elevación de 180 ms al pasar el cursor
    (desactivada con `prefers-reduced-motion`) y foco visible en todo.
- **Antes:** `landing-antes-1440.png` y `landing-antes-375.png`
- **Después:** `landing-despues-1440.png` y `landing-despues-375.png`
