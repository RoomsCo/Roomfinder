# 6.1 Evaluación heurística · pantallas 07 a 13 (estudiante) · Jeremy

Criterio del README: las 10 heurísticas de Nielsen con Sí o No sobre lo implementado. Un **No** significa que el problema estaba en la versión de `develop` (antes del Sprint 2) y se corrigió; por cada No van la corrección y las capturas antes y después.

Capturas en `docs/sprint2/capturas/jeremy/` (`<pantalla>-antes-<ancho>.png` y `<pantalla>-despues-<ancho>.png`).

| # | Heurística | ¿Se cumple? | Evidencia o corrección |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | **No** (corregido) | Ver corrección 1 |
| 2 | Coincidencia con el mundo real | Sí | Precios en soles por mes, distritos de Lima, "min al campus", fechas en español ("Sábado, 5 de diciembre") y estados "Pendiente de confirmación" y "Confirmada" |
| 3 | Control y libertad del usuario | Sí | Quitar favoritos, "Limpiar filtros", reprogramar y cancelar visitas; cancelar pide confirmación en dos pasos dentro de la tarjeta |
| 4 | Consistencia y estándares | **No** (corregido) | Ver corrección 2 |
| 5 | Prevención de errores | Sí | Horarios como chips, fecha pasada rechazada, una sola visita pendiente o confirmada por habitación, máximo 3 habitaciones al comparar y botones de cambiar ocultos cuando faltan menos de 3 horas |
| 6 | Reconocer antes que recordar | Sí | Comparación lado a lado, resumen de la habitación en la solicitud y pestañas con el conteo de cada grupo |
| 7 | Flexibilidad y eficiencia | Sí | Chips de filtro rápido, búsqueda mientras se escribe, corazón en la tarjeta y comparar desde Favoritos |
| 8 | Diseño estético y minimalista | **No** (corregido) | Ver corrección 3 |
| 9 | Ayudar a reconocer y recuperarse de errores | Sí | El error de fecha u hora aparece debajo del campo con `aria-describedby`; el detalle con un id que no existe muestra "No encontramos esa habitación" con botón para volver; los filtros sin resultados muestran "No hay habitaciones con esos filtros" con botón para limpiar |
| 10 | Ayuda y documentación | **No** (sin corregir) | El enlace "Ayuda" de la barra apunta a `#` y no abre nada. Sí hay textos de ayuda bajo los campos (por ejemplo, la regla de 3 horas). Queda como limitación hasta que el grupo defina la página de ayuda |

## Corrección 1 · Heurística 1 (visibilidad del estado) · pantalla 12 Confirmación

- **Problema:** la confirmación mostraba siempre los mismos datos escritos en el HTML ("Andrea recibió tu solicitud para el sábado 26 de septiembre a las 11:30"), aunque el estudiante hubiera pedido otra habitación, fecha u hora. El sistema informaba un estado que no era el real.
- **Corrección:** `iniciarConfirmacion` en `js/visitas.js` lee la visita recién guardada en `rf_visitas` (por `?id=`) y muestra el anfitrión, la fecha y la hora reales. El estado "enviada" corresponde a `estado: "Pendiente"` guardado.
- **Antes:** `confirmacion-solicitud-antes-1440.png` y `confirmacion-solicitud-antes-375.png`
- **Después:** `confirmacion-solicitud-despues-1440.png` y `confirmacion-solicitud-despues-375.png` (en la captura de escritorio: Jorge, jueves 10 de diciembre, 16:00)

## Corrección 2 · Heurística 4 (consistencia) · pantallas 11 Solicitar visita y 10 Comparar

- **Problema 1:** Solicitar visita decía "Podrás cancelar hasta 2 horas antes" y Mis solicitudes decía "hasta 3 horas antes". Dos reglas distintas para lo mismo. La regla correcta del SPEC es 3 horas.
- **Problema 2:** el botón de cada columna en Comparar decía "Solicitar visita" en escritorio y "Visitar" en móvil.
- **Corrección:** el texto de Solicitar visita pasó a "Podrás cancelar o reprogramar hasta 3 horas antes", y la regla se aplica con la constante `HORAS_MINIMAS_PARA_CAMBIAR = 3` en `js/visitas.js`. El botón de Comparar usa la misma clave `comparar.visitar` ("Solicitar visita") en todos los anchos.
- **Antes:** `solicitar-visita-antes-375.png`, `solicitar-visita-antes-1440.png` y `comparar-antes-375.png`
- **Después:** `solicitar-visita-despues-375.png`, `solicitar-visita-despues-1440.png` y `comparar-despues-375.png`

## Corrección 3 · Heurística 8 (diseño estético y minimalista) · pantallas 07, 08 y 09

- **Problema:** en las tarjetas el precio, el tiempo al campus y el título tenían casi el mismo peso visual, así que no se veía cuál era el dato que decide. En el detalle, el precio estaba en negro y sin jerarquía respecto al resto del texto.
- **Corrección** (todo en `css/estudiante.css`, con las variables de `base.css`):
  - El precio va más grande y en el color primario.
  - "min al campus" va en color secundario.
  - La foto es la protagonista de la tarjeta, con un zoom suave al pasar el cursor.
  - La tarjeta sube un poco con sombra al pasar el cursor.
  - Las tarjetas aparecen en 200 ms al filtrar.
  - Se respeta `prefers-reduced-motion`.
  - Se agregó un estado vacío con botón para limpiar filtros.
- **Antes:** `explorar-antes-1440.png`, `explorar-antes-375.png`, `favoritos-antes-1440.png`, `favoritos-antes-375.png`, `detalle-habitacion-antes-1440.png` y `detalle-habitacion-antes-375.png`
- **Después:** los mismos nombres con `-despues-`.

## Cosas a tener en cuenta

- El detalle antes mostraba una galería de dos fotos y "Compatibilidad 86 %". Ahora muestra una foto, porque el contrato de datos solo guarda `imagen`, y la compatibilidad se calcula con `reglasDe` (reglas de la habitación o preferencias del anfitrión, según el SPEC).
- En la captura de Comparar las filas "Baño" ya no están: ese dato no existe en el contrato.
- Los textos de las correcciones salen de lo que hace el código. Antes de entregar, conviene que Jeremy abra cada par de capturas y confirme que la diferencia se ve.
