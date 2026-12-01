# Validación con usuarios · Guion de entrevistas (TB4)

> **Para:** Carlos, Santiago, Jeremy y Williams · **Cuándo:** mar 1 dic (día de la entrega, 23:00), en cuanto la versión esté desplegada
> **Qué se compara:** el mismo objetivo hecho por dos caminos: **formulario o tabla** contra **asistente con IA**.

## Lo que pide el anuncio del 27 nov

| Requisito | Cómo lo cumple este guion |
|---|---|
| Mínimo 3 usuarios por segmento | 6 entrevistas: 3 estudiantes que buscan y 3 anfitriones (ver el reparto) |
| Tareas concretas, no "navega y opina" | Una tarea por segmento, que se lee tal cual y tiene un criterio de éxito |
| Preguntas puntuales en cada paso | Preguntas fijas después de cada camino y al comparar |
| Puntos de mejora en cada entrevista | Mínimo 1 por camino. Si dicen "todo bien", se repregunta (sección 5) |
| Grabado y subido a YouTube | Un video por entrevista, **editado de 3 a 5 minutos**, con enlace y hallazgos en el consolidado (sección 9) |

> Fuente: resumen del anuncio en `apuntes/tb4-sprint2.html` (sección "Anuncio del 27 de noviembre").
> El texto original del anuncio no está guardado en el repo. ⚠️ PENDIENTE: confirmar con el profesor
> en qué capítulo va esta sección. El anuncio no lo dice; se propone el Cap. VI, junto a la evaluación heurística.
> **La rúbrica del TB4 no tiene un criterio propio para esta sección** (`Rubrica_TB4_1ACC0237_202620.xlsx`):
> la pide solo el anuncio. Por eso el formato del video y de la tabla se toma de la última validación que
> pidió el enunciado, la **3.6 Validación del Prototipo** (`Enunciado_Trabajo_Final.pdf`): video editado de
> 3 a 5 minutos y una tabla por entrevista (sección 9.1).

## ⚠️ Decisiones del grupo antes de entrevistar

### D1 · La tarea del estudiante: resuelta agregando datos (opción B)

`williams.md` pide *"una visita en Surco por menos de S/ 900"*. Con las 4 habitaciones iniciales no
había ninguna, así que se agregaron las habitaciones 5 a 8 a `js/datos.js`. **⚠️ Hay que avisar al
grupo, porque `datos.js` es compartido.** Solo se agregó: las 4 habitaciones originales no cambian.

| id | Habitación | Distrito | Precio | Disponible | Papel en la tarea |
|---|---|---|---|---|---|
| 1 | Habitación luminosa cerca a UPC | Santiago de Surco | S/ 980 | Sí | Se pasa del precio |
| 2 | Cuarto con baño propio | Santiago de Surco | S/ 1 100 | Sí | Se pasa del precio |
| 3 | Habitación en depa compartido | San Borja | S/ 850 | Sí | Cumple el precio, no el distrito |
| 4 | Cuarto con cocina equipada | San Borja | S/ 920 | Sí | No cumple ninguno |
| **5** | **Habitación con escritorio amplio** | **Santiago de Surco** | **S/ 890** | **Sí** | **La única que cumple** |
| 6 | Cuarto económico en Surco | Santiago de Surco | S/ 870 | **No** | Trampa: ¿el filtro la oculta? ¿El asistente la rechaza? |
| 7 | Habitación con balcón | Santiago de Surco | S/ 920 | Sí | Se pasa por poco: ¿leen bien el tope? |
| 8 | Cuarto en casa familiar | La Molina | S/ 750 | Sí | Cumple el precio, no el distrito |

Ninguna cuenta de estudiante tiene visitas en la habitación 5, así que la regla de visita repetida
(`js/agent.js`, *"Ya tienes una visita pendiente o confirmada en esta habitación"*) no bloquea la tarea.

### D2 · Lo que tiene que existir en la versión desplegada

| Requisito | Quién | Estado (1 dic) |
|---|---|---|
| 07 Explorar filtra por distrito y precio con los datos reales | Jeremy | En el PR #8 (`feature/s2-estudiante`), aún sin merge |
| 11 Solicitar visita guarda en `rf_visitas` y deja elegir la fecha | Jeremy | En el PR #8, aún sin merge |
| 13 Mis solicitudes lee `rf_visitas` | Jeremy | En el PR #8, aún sin merge |
| 17 Interesados lista a los 5 interesados desde `rf_visitas` | Williams | Hecho (lee `rf_visitas`). ⚠️ Falta verlo en el navegador con Renzo |
| Botón **"Resumir con IA"** en la 17, que abre el asistente | Williams | Hecho |
| Asistente probado con la clave real | Williams | Hecho en local con `netlify dev` (ver el avance). Al desplegar, Williams carga su `ANTHROPIC_API_KEY` en Netlify |
| Mapa de la 19 | Williams | Al desplegar, Williams carga su `GOOGLE_MAPS_KEY` en Netlify |

Si algo de esta tabla no está desplegado el día de las entrevistas, la tarea de ese camino no se puede hacer.

## Reparto

**Por definir en el grupo.** Hacen falta 6 entrevistas: **3 estudiantes que buscan y 3 anfitriones**
(mínimo 3 por segmento). Cada uno avisa cuántas puede hacer y de qué segmento, y se anota aquí:

| Entrevistador | Segmento | Entrevistas |
|---|---|---|
| ⚠️ PENDIENTE | Estudiante que busca | |
| ⚠️ PENDIENTE | Anfitrión | |

**Anfitrión** es el mismo perfil del Segmento 2 del TB1: un estudiante que **ya tiene el espacio y busca
roomie**. Se le tutea (`proyecto/propuestas/guion_entrevistas_v2.md`, Segmento 2).

## Flujo de cada sesión (15 a 20 min grabados → video editado de 3 a 5 min)

```
 ┌──────────┐   ┌──────────────┐   ┌──────────────┐   ┌───────────┐
 │ Preparar │──▶│ Bienvenida y │──▶│   CAMINO 1   │──▶│ Preguntas │
 │  2 min   │   │consentimiento│   │ Formulario / │   │  1 a 4    │
 └──────────┘   │  (grabado)   │   │    tabla     │   └─────┬─────┘
                └──────────────┘   └──────────────┘         │
                                                            ▼
 ┌──────────┐   ┌──────────────┐   ┌──────────────┐   ┌───────────┐
 │  Cierre  │◀──│ Comparación y│◀──│ Preguntas    │◀──│ CAMINO 2  │◀── reiniciar datos
 │          │   │ mejoras (§5) │   │  5 a 9       │   │ Asistente │    (§1, paso 5)
 └──────────┘   └──────────────┘   └──────────────┘   └───────────┘
```

---

## 1 · Antes de grabar (checklist)

1. Abrir la **versión desplegada** en Netlify: ⚠️ PENDIENTE: URL (la pone Carlos en 5.1).
2. Usar **Google Chrome** en computadora. El micrófono del asistente (`webkitSpeechRecognition`) no
   funciona en Firefox ni en Safari.
3. Permitir el micrófono para el sitio **antes** de grabar, para no gastar la tarea en el aviso del navegador.
4. Empezar con datos limpios: abrir la consola (F12), escribir `localStorage.clear()` y recargar.
5. **Entre el camino 1 y el camino 2, repetir el paso 4 y volver a iniciar sesión.** Si no, la visita
   pedida con el formulario hace que el asistente rechace la segunda (regla de visita repetida).
6. Iniciar sesión con la cuenta de prueba del segmento. El entrevistado no crea cuenta.

   | Segmento | Correo | Contraseña |
   |---|---|---|
   | Estudiante | `maria.lopez@upc.edu.pe` | `12345678` |
   | Anfitrión | `andrea.rios@gmail.com` | `12345678` |

7. El **entrevistado maneja** la pantalla (control remoto en Meet o en tu laptop). Tú no haces clic.
8. Grabar con pantalla compartida y cámara, de modo que se vea qué hace y se oiga qué dice.
9. Tener un cronómetro a mano y la **hoja de observación** (sección 7) abierta.

## 2 · Bienvenida (grabada)

> "Hola [nombre], gracias por darme estos minutos. Estamos probando RoomFinder, una web para encontrar
> habitaciones cerca de tu universidad. **Lo que se prueba es la página, no tú**: si algo te cuesta, es
> un problema de la página y eso es justo lo que queremos encontrar. Te voy a pedir que hagas una tarea
> de dos formas y que **pienses en voz alta** mientras lo haces. No te voy a ayudar durante la tarea,
> pero al final conversamos. La sesión se graba solo para el curso. ¿Está bien si grabamos?"

**Reglas para el entrevistador durante las tareas**

| Sí | No |
|---|---|
| Leer la tarea tal cual y callarse | Decir dónde hacer clic o qué botón es |
| Preguntar "¿Qué estás pensando ahora?" si se queda en silencio | Dictarle la frase para el asistente |
| Anotar dónde duda, el tiempo y si terminó | Defender la página si la critica |
| Si se traba más de 2 min, preguntar "¿Qué harías si estuvieras solo?". Si sigue trabado, ayudar y anotarlo como **completó con ayuda** | Contar como "completó" una tarea terminada con tu ayuda |

---

## 3 · Segmento 1 · Estudiante que busca

### La tarea (leerla tal cual)

> "Imagina que buscas habitación cerca de la UPC de Monterrico. Quieres ir a **ver una habitación en
> Santiago de Surco que cueste menos de S/ 900**, **este sábado 5 de diciembre a las 10 de la mañana**. Pide esa visita."

*(Opción B de D1. El 5 de diciembre de 2026 es sábado. Se fija la hora porque tanto el formulario
como el asistente la piden, y así el resultado se puede comparar.)*

| Dato | Valor esperado | De dónde sale |
|---|---|---|
| Habitación que cumple | "Habitación con escritorio amplio", S/ 890, anfitrión Jorge | `js/datos.js`, habitación `id: 5` |
| Distractores | La 6 (S/ 870, **no disponible**), la 7 (S/ 920) y la 3 y la 8 (baratas, pero en otro distrito) | Tabla de D1 |
| Error a anotar | Pide la 6 o la 7, o el asistente acepta la 6 | Hoja de observación, fila "Errores" |
| Éxito | La visita aparece en **13 Mis solicitudes** para el 5 dic a las 10:00, en estado **Pendiente** | Contrato `rf_visitas` del `SPEC.md` |

### Camino 1 · Con el formulario

Este es el recorrido esperado, que no se le dice: **07 Explorar** → filtrar por distrito y precio →
**08 Detalle** → **11 Solicitar visita** → **12 Confirmación**.

| # | Pregunta al terminar | Qué se busca |
|---|---|---|
| 1 | ¿En qué paso dudaste o te detuviste? ¿Por qué? | Puntos de fricción |
| 2 | ¿Cómo supiste que la habitación cumplía con el distrito y el precio? | Si los filtros y las tarjetas muestran lo necesario |
| 3 | ¿Cómo supiste que la visita quedó pedida? ¿Dónde la buscarías después? | Visibilidad del estado (heurística 1) |
| 4 | Del 1 al 5, ¿qué tan fácil fue? ¿Qué le faltó para ser un 5? | Facilidad y mejora |

**→ Reiniciar los datos y volver a iniciar sesión (sección 1, paso 5).**

### Camino 2 · Hablándole al asistente

> "Ahora haz **lo mismo**, pero esta vez **pídeselo al asistente con tu voz**, con tus propias palabras."

No se le da ninguna frase de ejemplo: lo primero que diga es un dato del estudio. El asistente repite
la habitación, la fecha y la hora, y pide confirmación antes de guardar (`js/agent.js:83`).

| # | Pregunta al terminar | Qué se busca |
|---|---|---|
| 5 | ¿Qué le dijiste primero y por qué lo dijiste así? | Modelo mental del usuario |
| 6 | ¿El asistente te entendió a la primera? Si no, ¿qué tuviste que repetir o corregir? | Errores del reconocimiento de voz o del agente |
| 7 | ¿Te quedó claro qué hizo? ¿Confías en que la visita quedó pedida? ¿Cómo lo comprobarías? | Confianza en la IA |
| 8 | Cuando te pidió confirmar, ¿te pareció útil o te estorbó? | Prevención de errores (heurística 5) |
| 9 | Del 1 al 5, ¿qué tan fácil fue? ¿Qué le faltó para ser un 5? | Facilidad y mejora |

---

## 4 · Segmento 2 · Anfitrión (estudiante que busca roomie)

### Antes de la tarea

> "Pensando en tu vida real: si tuvieras que elegir con quién compartir tu espacio, ¿qué es lo que más
> te importa de esa persona?" *(Anotar sus criterios: horario, visitas, limpieza, ruido, mascotas u otros.)*

### La tarea (leerla tal cual)

> "Publicaste tu habitación 'Habitación luminosa cerca a UPC' y **cinco estudiantes** pidieron
> visitarla. Con lo que a ti te importa, **elige a cuál le aceptarías la visita primero**."

| Dato | Valor esperado | De dónde sale |
|---|---|---|
| Interesados | María López Quispe, Lucía Ramos, Diego Salas, Camila Torres y Renzo Paredes | `js/datos.js`, visitas 1, 3, 4, 5 y 6 de la habitación 1 |
| Perfil incompleto | Renzo no llenó sus preferencias ni su horario | `js/datos.js`, usuario `id: 7` |
| Error a anotar | La tabla o la IA le atribuyen a Renzo datos que no tiene, en vez de decir "sin dato" | Hoja de observación, fila "¿El asistente inventó…?" |
| Éxito | Elige a alguien **y explica por qué** con datos de la pantalla. Si además llega a **18 Solicitudes** y acepta la visita, mejor | No hay respuesta correcta: se mide si la pantalla le dio los datos para decidir |

### Camino 1 · Con la tabla de comparación

Recorrido esperado: **15 Panel** → **17 Interesados** → seleccionar 2 o más → leer la tabla.

| # | Pregunta al terminar | Qué se busca |
|---|---|---|
| 1 | ¿En qué paso dudaste? ¿Te costó encontrar a los interesados o seleccionarlos? | Puntos de fricción |
| 2 | ¿A quién elegiste y qué dato de la tabla te hizo decidir? | Qué criterio pesa |
| 3 | ¿Hubo algún dato que necesitabas y la tabla no mostraba? | Información que falta |
| 4 | Del 1 al 5, ¿qué tan fácil fue? ¿Qué le faltó para ser un 5? | Facilidad y mejora |

**→ Reiniciar los datos y volver a iniciar sesión (sección 1, paso 5).**

### Camino 2 · Con el resumen de la IA

> "Ahora **decide de nuevo**, pero esta vez **usa el botón 'Resumir con IA'** de la misma pantalla.
> Si quieres preguntarle algo más al asistente, **hazlo con tu voz**."

Recorrido esperado: **17 Interesados** → **Resumir con IA** → leer el resumen → (opcional) repreguntar por voz,
por ejemplo para filtrar por mascotas o por horario. No se le sugiere la repregunta.

| # | Pregunta al terminar | Qué se busca |
|---|---|---|
| 5 | ¿Encontraste el botón? ¿Qué esperabas que hiciera? | Visibilidad y expectativa |
| 6 | ¿El resumen te dijo algo que la tabla no? ¿Hubo algo que te pareció incorrecto o inventado? | Exactitud de la IA contra los datos |
| 7 | ¿Elegiste a la misma persona que con la tabla? ¿Por qué sí o por qué no? | Si la IA cambia la decisión |
| 8 | ¿Confiarías en ese resumen para decidir con quién vivir? ¿Qué tendría que mostrar para que confíes más? | Confianza en la IA |
| 9 | Del 1 al 5, ¿qué tan fácil fue? ¿Qué le faltó para ser un 5? | Facilidad y mejora |

---

## 5 · Comparación y puntos de mejora (ambos segmentos)

| # | Pregunta |
|---|---|
| 1 | ¿Qué diferencia notaste entre los dos caminos? |
| 2 | Si lo hicieras mañana desde tu celular, ¿cuál usarías? ¿Y en un lugar con ruido, como el bus? |
| 3 | **¿Qué cambiarías del formulario (o de la tabla)?** Pedir mínimo un cambio concreto |
| 4 | **¿Qué cambiarías del asistente?** Pedir mínimo un cambio concreto |
| 5 | ¿Hay algo que te molestó o te confundió y no te pregunté? |

### Si dicen que "todo está bien"

| Repregunta | Para qué |
|---|---|
| "Vi que te detuviste en [paso]. ¿Qué buscabas ahí?" | Volver a un momento concreto que anotaste |
| "Si se lo recomendaras a un amigo, ¿qué le advertirías?" | Sacar la crítica sin que parezca crítica |
| "Si pudieras quitar una sola cosa de la pantalla, ¿cuál sería?" | Obligar a elegir |

## 6 · Cierre

> "Esto nos sirve muchísimo para corregir la página. Gracias." *(Detener la grabación.)*

---

## 7 · Hoja de observación (una por entrevista)

Se llena **durante** la sesión. De aquí salen el consolidado y las correcciones del Cap. VI.

**Datos generales:** nombre · edad · distrito · universidad y carrera · segmento · entrevistador · fecha · navegador

| Campo | Camino 1 · Formulario o tabla | Camino 2 · Asistente |
|---|---|---|
| ¿Completó? (Sí · Con ayuda · No) | | |
| Tiempo (mm:ss) | | |
| Pasos donde dudó | | |
| Errores (clic equivocado, filtro mal, el asistente no entendió…) | | |
| Veces que repitió o corrigió lo que le dijo al asistente | — | |
| Primera frase que le dijo al asistente (textual) | — | |
| ¿El asistente inventó o se equivocó en algún dato? | — | |
| Facilidad 1 a 5 | | |
| Punto de mejora que dijo | | |
| Cita textual útil (con el minuto del video) | | |

## 8 · Después de la sesión

| Paso | Detalle |
|---|---|
| **Editar el video a 3 a 5 minutos** | Lo pide el enunciado: *"versión editada (no el video completo sin editar)"* (3.6). Deja: la tarea leída, cada camino (puede ir acelerado), el momento donde duda o se equivoca, la comparación y los puntos de mejora. Corta los silencios y la preparación |
| Subir el video a YouTube | Con la misma visibilidad que en el TB1. Título: `RoomFinder TB4 · Validación · <Segmento> · <Nombre>` |
| Sacar un screenshot del video | Va en la tabla de la entrevista (9.1). Que se vea al entrevistado usando el asistente |
| Pasar el enlace y la hoja de observación a Williams | Antes de la entrega del mar 1 dic. ⚠️ PENDIENTE: hora límite (antes de las 23:00) |
| Avisar en el grupo si el asistente falló | Si fallan el micrófono o la API, **no se repite la entrevista**: el fallo es un hallazgo y se anota |

---

## 9 · Consolidado (lo llena Williams)

### 9.1 · Tabla de cada entrevista (formato del enunciado, 3.6)

Una tabla por entrevista (6 en total), con los campos de la **3.6 Validación del Prototipo**. El resumen de
hallazgos sale de las secciones 9.2 y 9.3.

| Campo | Entrevista N |
|---|---|
| Segmento objetivo | Estudiante que busca · Anfitrión |
| Nombres y Apellidos del integrante | ⚠️ PENDIENTE |
| Nombres y Apellidos del usuario evaluador | ⚠️ PENDIENTE |
| Edad del entrevistado | ⚠️ PENDIENTE |
| Distrito del entrevistado | ⚠️ PENDIENTE |
| Screenshot del video | ⚠️ PENDIENTE |
| URL de YouTube | ⚠️ PENDIENTE |
| Resumen descriptivo de los hallazgos de usabilidad | ⚠️ PENDIENTE: formulario contra asistente, en 3 a 5 líneas |

**Índice de las 6 entrevistas**

| # | Segmento | Integrante | Usuario evaluador | URL de YouTube |
|---|---|---|---|---|
| 1 | Estudiante | ⚠️ PENDIENTE | ⚠️ PENDIENTE | ⚠️ PENDIENTE |
| 2 | Estudiante | ⚠️ PENDIENTE | ⚠️ PENDIENTE | ⚠️ PENDIENTE |
| 3 | Estudiante | ⚠️ PENDIENTE | ⚠️ PENDIENTE | ⚠️ PENDIENTE |
| 4 | Anfitrión | ⚠️ PENDIENTE | ⚠️ PENDIENTE | ⚠️ PENDIENTE |
| 5 | Anfitrión | ⚠️ PENDIENTE | ⚠️ PENDIENTE | ⚠️ PENDIENTE |
| 6 | Anfitrión | ⚠️ PENDIENTE | ⚠️ PENDIENTE | ⚠️ PENDIENTE |

### 9.2 · Resultados por entrevista

| # | Camino 1: completó · tiempo · facilidad | Camino 2: completó · tiempo · facilidad | Prefiere |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |

### 9.3 · Hallazgos de cada video

Se repite este bloque una vez por entrevista (6 veces). De aquí sale el "Resumen descriptivo" de la tabla 9.1 y los "ajustes realizados" que pide la 3.6 (sección 9.4).

**Entrevista N · ⚠️ PENDIENTE: nombre · Segmento · [enlace de YouTube]**

| Tipo | Hallazgo | Minuto | Camino |
|---|---|---|---|
| Positivo | | | |
| Problema | | | |
| Punto de mejora (lo dijo el usuario) | | | |
| Cita textual | | | |

### 9.4 · Hallazgos agrupados → corrección

| Hallazgo | Entrevistas donde aparece | Heurística (1 a 10) | Corrección propuesta | Responsable |
|---|---|---|---|---|
| | | | | |

> **Matiz para el análisis:** el camino con IA siempre va **segundo** (el anuncio dice "formulario
> tradicional contra el agente vía voz", en ese orden). Para entonces el entrevistado ya conoce la tarea y la habitación, así que la IA parte con ventaja. Si
> sale más rápida, hay que decirlo en los hallazgos y no atribuírselo solo al asistente.
