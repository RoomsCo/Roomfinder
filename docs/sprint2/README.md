# Sprint 2 · TB4 · Cómo trabajamos

Este archivo y el de tu nombre son para **tu IA**. Abre una sesión en la rama que te toca y dile:

> Lee `docs/sprint2/README.md`, `docs/sprint2/<tu-nombre>.md` y `SPEC.md`, y empecemos con el código.

Puedes cambiar tu archivo como quieras. Tú decides cuánto código escribe la IA; lo único fijo es que
**tienes que poder explicar lo que se sube**, porque en la exposición cada uno responde preguntas sobre
el código, la API, la IA y el despliegue (criterio 7, 5 puntos individuales).

## Fechas

| Cuándo | Qué |
|---|---|
| Dom 29 nov, noche | Ramas creadas. Cada uno saca las **capturas "antes"** de sus pantallas |
| Lun 30 nov, 22:00 | PR de cada rama a `develop` |
| Mar 1 dic, mañana | Integración, despliegue en Netlify, entrevistas, capturas "después" |
| **Mar 1 dic, 23:00** | **Entrega de `TB4_4`. Sube cada integrante**, no solo el Team Leader |
| Mié 2 dic, 13:10 | Exposición: 12 min con demo de la versión desplegada |

## Ramas

| Integrante | Rama | Archivo |
|---|---|---|
| Carlos Chavez | `feature/s2-landing` | [carlos.md](carlos.md) |
| Santiago Rojas | `feature/s2-acceso` | [santiago.md](santiago.md) |
| Hugo Jeremy Leonardo | `feature/s2-estudiante` | [jeremy.md](jeremy.md) |
| Williams Claros | `feature/s2-anfitrion` | [williams.md](williams.md) |

## Reglas para la IA (todas las sesiones)

1. **Lee `SPEC.md` antes de escribir código.** Ahí están el stack permitido (HTML, CSS y JS puro, sin
   frameworks ni librerías), el contrato de datos de `localStorage` y qué archivos son de quién.
2. **Edita solo los archivos de tu integrante.** Si necesitas algo de un archivo compartido
   (`base.css`, `app.css`, `datos.js`, `SPEC.md`), propón el cambio y avisa; no lo reescribas.
3. **No hagas commits ni push.** El integrante commitea con su propia cuenta. Propón el mensaje del
   commit en Conventional Commits (`feat(estudiante): filtra habitaciones por distrito`), **sin
   `Co-Authored-By`**. La captura de Contributors del informe tiene que mostrar a los cuatro.
4. **Commits chicos y frecuentes**, uno por función terminada. El informe pide 3 a 5 commits
   representativos de cada sprint y la rúbrica premia que todos aparezcan en el historial.
5. **Nunca** pongas una API key en el código ni en un commit. Solo va en `.env`, que está en `.gitignore`.
6. Idioma de trabajo, de los textos de la interfaz y de los commits: español.

## Validación: la IA la hace sola, sin escribir tests

Al terminar cada pantalla, antes de proponer el commit, la IA la prueba en un navegador real con la
herramienta que tenga (Playwright, Claude in Chrome o Chrome sin ventana):

- [ ] Abre la página y recorre el flujo como un usuario: llenar, enviar, filtrar, borrar.
- [ ] La consola no tiene errores.
- [ ] `localStorage` guardó lo esperado con la forma del contrato (revísalo en la consola).
- [ ] Al recargar, los datos siguen ahí.
- [ ] Los errores se ven: formulario vacío, dato inválido, API caída (si aplica).
- [ ] Se ve bien a **375 px** y a **1440 px**.
- [ ] Al cambiar a `en_US`, los textos de la pantalla cambian.
- [ ] Se usa con teclado: Tab llega a todo y el foco se ve.

Si algo falla, la IA lo corrige y vuelve a probar. Al final deja una captura en
`docs/sprint2/capturas/<tu-nombre>/`.

## Dos sesiones en paralelo: código e informe

Puedes abrir **dos sesiones**: una para el código y otra para el informe. No se hablan directamente;
se comunican por un archivo, **`docs/sprint2/avance/<tu-nombre>.md`**.

```
Sesión de código ──escribe──▶ avance/<tu-nombre>.md ──lee──▶ Sesión de informe
   (pantallas, JS, CSS)        qué se hizo, commits,          (redacta tus secciones
                               capturas, IA usada)             en informe/<tu-nombre>/)
```

**La sesión de código**, cada vez que termina algo, agrega una entrada al avance:

```markdown
## <fecha y hora> · <qué se terminó>
- Archivos: …
- Commit propuesto: feat(...): …   (el integrante pone el hash cuando lo haga)
- Historia de usuario: US-…
- Capturas: capturas/<tu-nombre>/…
- Decisiones: por qué se hizo así (lo que te pueden preguntar en la exposición)
- IA usada: herramienta y modelo · qué se le pidió · qué se aceptó tal cual · qué se cambió a mano
- Para el informe: sí
```

**La sesión de informe** lee ese avance, `SPEC.md`, la rúbrica (resumen abajo) y redacta tus secciones
en `docs/sprint2/informe/<tu-nombre>/<sección>.md`, con las tablas del enunciado, listas para pegar en
el Word. Si termina antes que el código, avanza con lo que no depende de él (texto de Términos, guion de
entrevistas, conclusiones) y deja `⚠️ PENDIENTE: <qué falta>` donde falta un dato. **No inventa** fechas,
nombres, commits, URLs ni resultados de entrevistas: los pide o deja el hueco.

Si usas una sola sesión, igual: primero el código y, al terminar, el informe con el mismo avance.

La sección **"IA usada"** del avance es la bitácora: con ella Williams arma la Declaración de Uso de IA.
Tienes que poder defender oralmente lo que registres.

## Estilo: lo que dijo el profesor

En el TB3 el profesor dijo que el estilo estaba **muy simple e igual en todo**. Cada área le da su
propio carácter **sin salir del sistema de diseño**: mismos tokens de `base.css`, misma tipografía,
mismos componentes de `app.css`, pero con distinta composición y jerarquía:

- Jerarquía clara: un elemento protagonista por pantalla, no todo del mismo tamaño y peso.
- Estados vivos hechos con JS: badges de estado, toasts de confirmación, estados vacíos con una acción,
  carga y error.
- Imágenes donde el usuario decide: fotos de las habitaciones en tarjetas y en el detalle.
- Microinteracciones discretas: hover, transición de 150 a 200 ms y foco visible. Siempre respetar
  `prefers-reduced-motion`.

Cada mejora de estilo es una corrección de la **heurística 8 (Diseño estético y minimalista)** del
Cap. VI, por eso hacen falta la captura antes y después. **Saca las capturas "antes" de tus pantallas
hoy, antes de tocar nada** (375 px y 1440 px).

## Informe y entregables: quién hace qué

Plantilla y numeración del enunciado: Cap. IV **4.3** Sprint 2, **Cap. V** Despliegue y **Cap. VI** Cierre.

| Carlos | Santiago | Jeremy | Williams |
|---|---|---|---|
| 4.3.1 Sprint Planning | 4.3.2 Sprint Backlog y Trello | 4.3.3 Development Evidence | Validación con usuarios (guion, consolidado, YouTube) |
| 4.3.4 Team Collaboration Insights | 6.1 Evaluación heurística (consolida) | Conclusiones y recomendaciones | Declaración de Uso de IA (consolida) |
| 5.1 Evidencia de Despliegue | Registro de Versiones | Bibliografía APA | Presentación `.pptx` (arma) |
| Informe de Participación, zip y nombres | | Student Outcome (consolida) | |

**Cada uno, además:**

- Su fila del **Student Outcome**: c1 diseña, c2 implementa, c3 valida, con acciones concretas suyas.
- Las heurísticas de **sus** pantallas: Sí o No y, si es No, la corrección con captura antes y después.
- **Entrevistas** (6 en total, mínimo 3 por segmento): Jeremy 2 estudiantes, Santiago 1 estudiante,
  Williams 2 anfitriones, Carlos 1 anfitrión.
- Sus **diapositivas** y su parte de la exposición.
- Su entrada de **IA usada** en el avance.

### Lo que pide cada sección (enunciado y rúbrica del TB4)

| Sección | Contenido exacto |
|---|---|
| 4.3.1 Sprint Planning | Tabla: Sprint # 2 · Fecha/Hora/Modalidad · Elaborado por/Participantes · Sprint Goal · Velocity/Story Points comprometidos · **Evidencia de reunión** (captura con participantes visibles) |
| 4.3.2 Sprint Backlog | Tabla User Story ID · Task Id · Description · Assigned To · Status, derivada de las US. **Captura del tablero Trello y su URL pública** |
| 4.3.3 Development Evidence | 3 a 5 commits representativos: Repository · Branch · Commit Id · Commit Message · Qué se implementó |
| 4.3.4 Collaboration Insights | Capturas del historial de commits del sprint, de Contributors y de los PRs. Deben aparecer **los cuatro** |
| 5.1 Despliegue | Tabla Producto · Repositorio · Tecnología · Servicio de Despliegue · URL Pública, para Landing Page y Web Application |
| 6.1 Evaluación heurística | Las 10 heurísticas de Nielsen con Sí/No sobre lo **implementado**. Por cada No: Heurística · Qué se corrigió · Captura antes · Captura después |
| Validación con usuarios | Anuncio del 27 nov: ≥3 usuarios por segmento, tareas concretas comparando **formulario vs. agente por voz**, preguntas en cada paso, puntos de mejora, video en YouTube con enlace y hallazgos |
| Conclusiones y recomendaciones | ≥2 de cada una del TB4. Conclusiones con evidencia, contrastando el Startup Profile con lo obtenido. Recomendaciones alineadas al modelo de negocio |
| Bibliografía | APA 7, orden alfabético, todas las fuentes citadas. Sin acortadores de enlace |
| Registro de Versiones | Fila del TB4 con los cambios desde el TB3 |
| Entregables | `report_1ACC0237-202620.docx` · `keynote_1ACC0237-202620.pptx` · `report_team_1ACC0237-202620.docx` · `report_ia_1ACC0237-202620.docx` · `project_1ACC0237-202620.zip` (sin `node_modules`, sin `.env`, sin `.netlify`) |

Además: Términos de Servicio en el footer de la landing y de la app, i18n (es_419 y en_US) y ARIA.
