# Santiago Rojas · `feature/s2-acceso`

Lee primero [README.md](README.md) y [SPEC.md](../../SPEC.md). Puedes ajustar este archivo a tu manera.

## Código

**Tuyo:** `pages/auth/*` (02 a 06), `pages/estudiante/perfil.html` (14), `css/acceso.css`,
`css/perfil.css`, `js/validacion.js`, `js/auth.js`, `js/perfil.js`.
Historias probables: US01 (registro con rol), US02 (inicio de sesión), US03 (perfil de convivencia) y
US07 (sello de verificado). Confírmalas con el Product Backlog actual.

**Prioridad: `validacion.js` y `auth.js` primero.** Las demás ramas los usan. Si tienes uno listo,
avisa al grupo para que lo copien a su rama mientras llega el merge.

| Pantalla o archivo | Qué tiene que hacer el JavaScript |
|---|---|
| `js/validacion.js` | Validación con la **Constraint Validation API** para cualquier formulario: al enviar y al salir de cada campo, revisa `validity`, escribe el mensaje en español (y en inglés con `t`) en el elemento de `aria-describedby`, pone `aria-invalid="true"` y lleva el foco al primer error. Exporta una función como `validarFormulario(form)` que devuelve `true` o `false`, que usan todos |
| `js/auth.js` | Sesión: `iniciarSesion`, `cerrarSesion`, `sesionActual`. **Guardas por rol**: una página de `estudiante/` sin sesión de estudiante manda a login; lo mismo para `anfitrion/`. Pinta el nombre del usuario en la cabecera y hace funcionar "Cerrar sesión" en todas las páginas |
| 02 Login | Valida correo y contraseña contra `rf_usuarios`, con error visible si no coinciden. Guarda `rf_sesion_actual` y redirige según el rol |
| 03 Recuperar | Valida el correo y muestra la confirmación (simulada, sin enviar correo) |
| 04 Crear cuenta | Valida (correo con dominio universitario si es estudiante, contraseña ≥ 8, confirmación igual). No permite correos repetidos. Guarda el usuario con `rol: null` |
| 05 Selección de rol | Guarda el rol elegido y redirige a 06 o a la app |
| 06 Verificar correo | Simula el código y marca `verificado: true` |
| 14 Perfil | Carga y guarda datos personales y **preferencias de convivencia** (los chips) con los valores del contrato. Toast "Cambios guardados" |

**Cambiar en el HTML:** los formularios de `auth/` usan `method="dialog"` y envían con `<a href>`.
Pasa a `<button type="submit">` y quita `method="dialog"` (regla del SPEC). Los `value=` de ejemplo
(María, 12345678) se quitan: ahora los datos los escribe el usuario.

**Estilo:** el acceso es un flujo, así que muéstralo como uno: indicador de paso (1 de 3) en crear
cuenta, rol y verificación, mensajes de error con ícono y estado de carga en el botón al enviar.
Saca las capturas "antes" hoy.

## Informe (sesión de informe)

| Sección | Qué necesita |
|---|---|
| **4.3.2 Sprint Backlog** | Tabla User Story ID · Task Id · Description · Assigned To · Status, una tarea por pantalla y por archivo JS de los cuatro (sácalas de los cuatro `docs/sprint2/<nombre>.md`). Tablero Trello del Sprint 2 con esas tareas, **captura y URL pública**. Story points por US para que Carlos calcule la velocity |
| **6.1 Evaluación heurística** (consolidas) | Tabla de las 10 heurísticas con Sí/No sobre la versión implementada. Recibes de cada integrante su evaluación y sus correcciones (`informe/<nombre>/heuristicas.md`) y armas una sola tabla por heurística corregida: Heurística · Qué se corrigió · Captura antes · Captura después. Candidatas seguras: 1 (feedback al guardar), 4 (enlaces `#`), 5 (validación), 8 (estilo, lo que dijo el profesor), 9 (error de la API) y 10 (Ayuda) |
| **Registro de Versiones** | Fila TB4 con fecha, autores y los cambios desde el TB3 (caps. 4.3, V y VI, más correcciones) |
| Tu parte | Fila del Student Outcome, heurísticas de acceso y perfil, 1 entrevista a un estudiante, tus diapositivas |
