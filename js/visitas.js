// ===== Visitas (pantallas 11 a 13) · Jeremy =====
// 11 Solicitar visita · 12 Confirmación · 13 Mis solicitudes
// Guarda y lee rf_visitas con el contrato del SPEC: { id, habitacionId, estudianteId, fecha, hora, mensaje, estado }.

agregarTextos({
  es_419: {
    "nav.explorar": "Explorar", "nav.favoritos": "Favoritos", "nav.solicitudes": "Mis solicitudes", "nav.ayuda": "Ayuda",
    "nav.menu": "Menú de navegación", "nav.terminos": "Términos de Servicio",
    "tarjeta.disponible": "Disponible ahora",
    "visita.titulo": "Solicitar visita",
    "visita.subtitulo": "Elige un horario disponible y cuéntale algo a {nombre}.",
    "visita.fecha": "Fecha", "visita.horario": "Horario", "visita.mensaje": "Mensaje para {nombre}",
    "visita.mensaje.ejemplo": "Hola, estudio en la UPC y quisiera conocer la habitación.",
    "visita.nota": "Podrás cancelar o reprogramar hasta 3 horas antes. Verifica fecha y hora antes de enviar.",
    "visita.confirmar": "Confirmar solicitud",
    "visita.resumen": "Resumen", "visita.elegido": "Horario elegido: {hora}", "visita.sinHorario": "Aún no eliges un horario",
    "visita.error.fecha.vacia": "Elige una fecha para la visita.",
    "visita.error.fecha.pasada": "La fecha no puede ser anterior a hoy.",
    "visita.error.hora.vacia": "Elige un horario.",
    "visita.error.hora.pasada": "Ese horario ya pasó. Elige uno posterior.",
    "visita.error.duplicada": "Ya tienes una visita pendiente o confirmada en esta habitación.",
    "visita.error.nodisponible": "Esta habitación ya no está disponible.",
    "visita.error.habitacion.titulo": "No encontramos esa habitación",
    "visita.error.habitacion.texto": "Elige una habitación para solicitar la visita.",
    "visita.error.habitacion.boton": "Volver a explorar",
    "confirmacion.titulo": "¡Solicitud enviada!",
    "confirmacion.texto": "{nombre} recibió tu solicitud para el {fecha} a las {hora}. Te notificaremos cuando responda.",
    "confirmacion.estado": "Estado: enviada",
    "confirmacion.ver": "Ver mis solicitudes", "confirmacion.volver": "Volver a explorar",
    "confirmacion.siguiente": "Próximo paso: espera la confirmación del anfitrión.",
    "confirmacion.favoritos": "Revisar favoritos",
    "confirmacion.error.titulo": "No encontramos esa solicitud",
    "confirmacion.error.texto": "Revisa tus solicitudes para ver el estado de tus visitas.",
    "solicitudes.titulo": "Mis solicitudes",
    "solicitudes.subtitulo": "Revisa, reprograma o cancela tus visitas.",
    "solicitudes.tabs": "Filtrar solicitudes",
    "solicitudes.proximas": "Próximas ({n})", "solicitudes.pendientes": "Pendientes ({n})", "solicitudes.historial": "Historial",
    "solicitudes.leyenda": "Pendiente · Confirmada",
    "solicitudes.vacio.titulo": "No tienes solicitudes aquí",
    "solicitudes.vacio.texto": "Cuando solicites una visita, aparecerá en esta lista.",
    "solicitudes.vacio.boton": "Explorar habitaciones",
    "estado.Pendiente": "Pendiente de confirmación", "estado.Confirmada": "Confirmada",
    "estado.Rechazada": "Rechazada", "estado.Cancelada": "Cancelada",
    "solicitudes.anfitrion": "{nombre} · anfitrión verificado",
    "solicitudes.anfitrionSin": "{nombre} · anfitrión sin verificar",
    "solicitudes.cancelar": "Cancelar visita", "solicitudes.reprogramar": "Reprogramar",
    "solicitudes.seguro": "¿Cancelar esta visita?", "solicitudes.si": "Sí, cancelar", "solicitudes.no": "No",
    "solicitudes.tarde": "Ya no se puede cambiar: faltan menos de 3 horas.",
    "solicitudes.cancelada": "Visita cancelada.", "solicitudes.reprogramada": "Nuevo horario enviado. Queda pendiente de confirmación.",
    "reprogramar.titulo": "Reprogramar visita", "reprogramar.actual": "{habitacion} · actual: {fecha}, {hora}",
    "reprogramar.fecha": "Nueva fecha", "reprogramar.horarios": "Horarios disponibles",
    "reprogramar.mensaje": "Mensaje para {nombre} (opcional)",
    "reprogramar.nota": "Puedes reprogramar o cancelar hasta 3 horas antes de la visita.",
    "reprogramar.volver": "Volver", "reprogramar.enviar": "Enviar nuevo horario",
  },
  en_US: {
    "nav.explorar": "Explore", "nav.favoritos": "Favorites", "nav.solicitudes": "My requests", "nav.ayuda": "Help",
    "nav.menu": "Navigation menu", "nav.terminos": "Terms of Service",
    "tarjeta.disponible": "Available now",
    "visita.titulo": "Request a visit",
    "visita.subtitulo": "Pick an available time and tell {nombre} something about you.",
    "visita.fecha": "Date", "visita.horario": "Time", "visita.mensaje": "Message for {nombre}",
    "visita.mensaje.ejemplo": "Hi, I study at UPC and would like to see the room.",
    "visita.nota": "You can cancel or reschedule up to 3 hours before. Check the date and time before sending.",
    "visita.confirmar": "Confirm request",
    "visita.resumen": "Summary", "visita.elegido": "Selected time: {hora}", "visita.sinHorario": "You haven't picked a time yet",
    "visita.error.fecha.vacia": "Pick a date for the visit.",
    "visita.error.fecha.pasada": "The date cannot be earlier than today.",
    "visita.error.hora.vacia": "Pick a time.",
    "visita.error.hora.pasada": "That time has already passed. Pick a later one.",
    "visita.error.duplicada": "You already have a pending or confirmed visit for this room.",
    "visita.error.nodisponible": "This room is no longer available.",
    "visita.error.habitacion.titulo": "We couldn't find that room",
    "visita.error.habitacion.texto": "Pick a room to request the visit.",
    "visita.error.habitacion.boton": "Back to explore",
    "confirmacion.titulo": "Request sent!",
    "confirmacion.texto": "{nombre} received your request for {fecha} at {hora}. We'll notify you when they reply.",
    "confirmacion.estado": "Status: sent",
    "confirmacion.ver": "View my requests", "confirmacion.volver": "Back to explore",
    "confirmacion.siguiente": "Next step: wait for the host's confirmation.",
    "confirmacion.favoritos": "Review favorites",
    "confirmacion.error.titulo": "We couldn't find that request",
    "confirmacion.error.texto": "Check your requests to see the status of your visits.",
    "solicitudes.titulo": "My requests",
    "solicitudes.subtitulo": "Review, reschedule or cancel your visits.",
    "solicitudes.tabs": "Filter requests",
    "solicitudes.proximas": "Upcoming ({n})", "solicitudes.pendientes": "Pending ({n})", "solicitudes.historial": "History",
    "solicitudes.leyenda": "Pending · Confirmed",
    "solicitudes.vacio.titulo": "No requests here",
    "solicitudes.vacio.texto": "When you request a visit, it will show up in this list.",
    "solicitudes.vacio.boton": "Explore rooms",
    "estado.Pendiente": "Pending confirmation", "estado.Confirmada": "Confirmed",
    "estado.Rechazada": "Declined", "estado.Cancelada": "Cancelled",
    "solicitudes.anfitrion": "{nombre} · verified host",
    "solicitudes.anfitrionSin": "{nombre} · unverified host",
    "solicitudes.cancelar": "Cancel visit", "solicitudes.reprogramar": "Reschedule",
    "solicitudes.seguro": "Cancel this visit?", "solicitudes.si": "Yes, cancel", "solicitudes.no": "No",
    "solicitudes.tarde": "It can't be changed anymore: less than 3 hours left.",
    "solicitudes.cancelada": "Visit cancelled.", "solicitudes.reprogramada": "New time sent. It is pending confirmation.",
    "reprogramar.titulo": "Reschedule visit", "reprogramar.actual": "{habitacion} · current: {fecha}, {hora}",
    "reprogramar.fecha": "New date", "reprogramar.horarios": "Available times",
    "reprogramar.mensaje": "Message for {nombre} (optional)",
    "reprogramar.nota": "You can reschedule or cancel up to 3 hours before the visit.",
    "reprogramar.volver": "Back", "reprogramar.enviar": "Send new time",
  },
});

// ----- Ayudas -----
const crearNodo = (etiqueta, clase, texto = "") => {
  const nodo = document.createElement(etiqueta);
  if (clase) nodo.className = clase;
  nodo.textContent = texto;
  return nodo;
};

const crearIconoVisita = (nombre, tamano = 14) => {
  const icono = document.createElement("img");
  icono.src = `../../img/${nombre}.svg`;
  icono.alt = "";
  icono.width = tamano;
  icono.height = tamano;
  return icono;
};

const textoCon = (clave, valores) =>
  Object.entries(valores).reduce((texto, [nombre, valor]) => texto.replace(`{${nombre}}`, valor), t(clave));

const porId = (id) => document.getElementById(id);
// La imagen es el nombre de un archivo en img/ o una data URL (foto subida desde la 16 o desde el asistente).
const rutaFotoVisita = (imagen) => (imagen?.startsWith("data:") ? imagen : `../../img/${imagen}`);
const HORAS_DISPONIBLES = ["10:00", "11:30", "16:00", "18:00"];
const HORAS_MINIMAS_PARA_CAMBIAR = 3;

// ----- Datos -----
// La sesión la crea auth.js (que también redirige si no hay sesión o el rol no es estudiante). María (id 1) solo es un respaldo.
const estudianteActual = () => {
  const sesion = leerDatos("rf_sesion_actual", null);
  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  return usuarios.find((u) => u.id === (sesion ? sesion.id : 1)) ?? usuarios[0];
};

const leerVisitas = () => leerDatos("rf_visitas", visitasIniciales);
const leerHabitacion = (id) => leerDatos("rf_habitaciones", habitacionesIniciales).find((h) => h.id === Number(id));
const leerAnfitrion = (habitacion) => leerDatos("rf_usuarios", usuariosIniciales).find((u) => u.id === habitacion.anfitrionId);
const nombreAnfitrion = (habitacion) => {
  const anfitrion = leerDatos("rf_usuarios", usuariosIniciales).find((u) => u.id === habitacion.anfitrionId);
  return anfitrion ? anfitrion.nombre.split(" ")[0] : "El anfitrión";
};

const hoyISO = () => new Date().toLocaleDateString("sv-SE"); // AAAA-MM-DD en hora local
const inicioDeVisita = (fecha, hora) => new Date(`${fecha}T${hora}`);

const fechaLarga = (fecha) => {
  const idioma = idiomaActual() === "en_US" ? "en-US" : "es-PE";
  const texto = new Date(`${fecha}T00:00`).toLocaleDateString(idioma, { weekday: "long", day: "numeric", month: "long" });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

const pintarNombreEstudiante = () => {
  const nombre = porId("nombre-usuario");
  if (nombre) nombre.textContent = estudianteActual().nombre.split(" ")[0];
};

const crearVisita = (habitacionId, fecha, hora, mensaje) => {
  const visitas = leerVisitas();
  const visita = { id: Date.now(), habitacionId, estudianteId: estudianteActual().id, fecha, hora, mensaje, estado: "Pendiente" };
  guardarDatos("rf_visitas", [...visitas, visita]);
  return visita;
};

const cancelarVisita = (visitaId) => {
  guardarDatos("rf_visitas", leerVisitas().map((v) => (v.id === visitaId ? { ...v, estado: "Cancelada" } : v)));
};

const reprogramarVisita = (visitaId, fecha, hora, mensaje) => {
  guardarDatos(
    "rf_visitas",
    leerVisitas().map((v) =>
      v.id === visitaId ? { ...v, fecha, hora, mensaje: mensaje || v.mensaje, estado: "Pendiente" } : v
    )
  );
};

const horasHastaVisita = (visita) => (inicioDeVisita(visita.fecha, visita.hora) - new Date()) / 3600000;
const puedeModificarVisita = (visita) =>
  ["Pendiente", "Confirmada"].includes(visita.estado) && horasHastaVisita(visita) >= HORAS_MINIMAS_PARA_CAMBIAR;

// ----- Validación (Constraint Validation API) -----
// Devuelve la clave del error o "" si fecha y hora sirven.
const errorDeFecha = (fecha) => {
  if (!fecha) return "visita.error.fecha.vacia";
  return fecha < hoyISO() ? "visita.error.fecha.pasada" : "";
};

const errorDeHora = (fecha, hora) => {
  if (!hora) return "visita.error.hora.vacia";
  return fecha && inicioDeVisita(fecha, hora) <= new Date() ? "visita.error.hora.pasada" : "";
};

const mostrarErrorVisita = (campo, idError, clave) => {
  const mensaje = clave ? t(clave) : "";
  campo.setCustomValidity(mensaje);
  campo.setAttribute("aria-invalid", clave ? "true" : "false");
  campo.setAttribute("aria-describedby", idError);
  const elemento = porId(idError);
  elemento.textContent = mensaje;
  elemento.hidden = !clave;
};

// Valida fecha y hora de un formulario con los ids dados. Devuelve true si todo está bien.
const validarFechaYHora = (formulario, { idFecha, nombreHora, idErrorFecha, idErrorHora }) => {
  const campoFecha = formulario.elements[idFecha];
  const horas = formulario.elements[nombreHora];
  const primeraHora = horas[0];
  mostrarErrorVisita(campoFecha, idErrorFecha, errorDeFecha(campoFecha.value));
  mostrarErrorVisita(primeraHora, idErrorHora, errorDeHora(campoFecha.value, horas.value));
  const valido = campoFecha.checkValidity() && primeraHora.checkValidity();
  if (!valido) (campoFecha.checkValidity() ? primeraHora : campoFecha).focus();
  return valido;
};

// Toast: mensaje que aparece solo, sin recargar
let temporizadorToast = null;
const mostrarToast = (mensaje) => {
  let toast = porId("toast-visitas");
  if (!toast) {
    toast = crearNodo("p", "student-toast");
    toast.id = "toast-visitas";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = mensaje;
  toast.hidden = false;
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => (toast.hidden = true), 4000);
};

// ===== 11 Solicitar visita =====
const pintarHorarioElegido = () => {
  const elegido = document.querySelector('input[name="hora"]:checked');
  porId("horario-elegido").textContent = elegido ? textoCon("visita.elegido", { hora: elegido.value }) : t("visita.sinHorario");
};

const iniciarSolicitarVisita = () => {
  const habitacion = leerHabitacion(new URLSearchParams(location.search).get("id"));
  porId("visita-error").hidden = Boolean(habitacion);
  porId("visita-contenido").hidden = !habitacion;
  porId("visita-resumen").hidden = !habitacion;
  if (!habitacion) return;

  const anfitrion = nombreAnfitrion(habitacion);
  porId("visita-subtitulo").textContent = textoCon("visita.subtitulo", { nombre: anfitrion });
  porId("etiqueta-mensaje").textContent = textoCon("visita.mensaje", { nombre: anfitrion });
  porId("resumen-habitacion").textContent = habitacion.titulo;
  porId("resumen-meta").textContent = `S/ ${habitacion.precio.toLocaleString("en-US")}/mes · ${habitacion.minutos} min a UPC`;
  porId("mensaje").value = t("visita.mensaje.ejemplo");

  const formulario = porId("formulario-visita");
  const campoFecha = porId("fecha");
  campoFecha.min = hoyISO();
  formulario.addEventListener("change", pintarHorarioElegido);
  pintarHorarioElegido();

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const opciones = { idFecha: "fecha", nombreHora: "hora", idErrorFecha: "error-fecha", idErrorHora: "error-hora" };
    if (!validarFechaYHora(formulario, opciones)) return;

    const aviso = porId("error-formulario");
    const fecha = campoFecha.value;
    const hora = formulario.elements.hora.value;
    // Misma regla que el asistente: una sola visita pendiente o confirmada por habitación
    const repetida = leerVisitas().some(
      (v) => v.habitacionId === habitacion.id && v.estudianteId === estudianteActual().id &&
             ["Pendiente", "Confirmada"].includes(v.estado)
    );
    const clave = !habitacion.disponible ? "visita.error.nodisponible" : repetida ? "visita.error.duplicada" : "";
    aviso.textContent = clave ? t(clave) : "";
    aviso.hidden = !clave;
    if (clave) return;

    const visita = crearVisita(habitacion.id, fecha, hora, porId("mensaje").value.trim());
    location.href = `confirmacion-solicitud.html?id=${visita.id}`;
  });
};

// ===== 12 Confirmación =====
const iniciarConfirmacion = () => {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const visita = leerVisitas().find((v) => v.id === id && v.estudianteId === estudianteActual().id);
  const habitacion = visita ? leerHabitacion(visita.habitacionId) : null;
  porId("confirmacion-contenido").hidden = !visita || !habitacion;
  porId("confirmacion-error").hidden = Boolean(visita && habitacion);
  if (!visita || !habitacion) return;

  porId("confirmacion-texto").textContent = textoCon("confirmacion.texto", {
    nombre: nombreAnfitrion(habitacion),
    fecha: fechaLarga(visita.fecha).toLowerCase(),
    hora: visita.hora,
  });
};

// ===== 13 Mis solicitudes =====
let pestanaActiva = "proximas";
let idParaCancelar = null;
let idReprogramando = null;

const visitasDelEstudiante = () =>
  leerVisitas()
    .filter((v) => v.estudianteId === estudianteActual().id)
    .sort((a, b) => inicioDeVisita(a.fecha, a.hora) - inicioDeVisita(b.fecha, b.hora));

const esFutura = (visita) => inicioDeVisita(visita.fecha, visita.hora) >= new Date();
const FILTROS_PESTANA = {
  proximas: (v) => ["Pendiente", "Confirmada"].includes(v.estado) && esFutura(v),
  pendientes: (v) => v.estado === "Pendiente" && esFutura(v),
  historial: (v) => !FILTROS_PESTANA.proximas(v),
};

const crearInsigniaEstado = (estado) => {
  const clase = { Pendiente: "badge badge--teal", Confirmada: "badge badge--success" }[estado] ?? "badge";
  const icono = { Pendiente: "icon-clock", Confirmada: "icon-circle-check-success" }[estado];
  const insignia = crearNodo("span", clase);
  if (icono) insignia.append(crearIconoVisita(icono));
  insignia.append(t(`estado.${estado}`));
  return insignia;
};

const crearAccionesVisita = (visita) => {
  const acciones = crearNodo("div", "visit-card__actions");
  if (!["Pendiente", "Confirmada"].includes(visita.estado) || !esFutura(visita)) return acciones;

  if (!puedeModificarVisita(visita)) {
    acciones.append(crearNodo("p", "visit-card__late", t("solicitudes.tarde")));
    return acciones;
  }
  if (idParaCancelar === visita.id) {
    const si = crearNodo("button", "app-button app-button--primary", t("solicitudes.si"));
    si.type = "button";
    si.addEventListener("click", () => {
      cancelarVisita(visita.id);
      idParaCancelar = null;
      if (idReprogramando === visita.id) idReprogramando = null;
      pintarSolicitudes();
      mostrarToast(t("solicitudes.cancelada"));
    });
    const no = crearNodo("button", "app-button app-button--secondary", t("solicitudes.no"));
    no.type = "button";
    no.addEventListener("click", () => {
      idParaCancelar = null;
      pintarSolicitudes();
    });
    acciones.append(crearNodo("p", "visit-card__confirm", t("solicitudes.seguro")), si, no);
    return acciones;
  }

  const cancelar = crearNodo("button", "visit-card__cancel", t("solicitudes.cancelar"));
  cancelar.type = "button";
  cancelar.addEventListener("click", () => {
    idParaCancelar = visita.id;
    pintarSolicitudes();
  });
  const reprogramar = crearNodo("button", "app-button app-button--secondary", t("solicitudes.reprogramar"));
  reprogramar.type = "button";
  reprogramar.addEventListener("click", () => {
    idReprogramando = visita.id;
    pintarSolicitudes();
    porId("reprogramar-titulo").focus();
  });
  acciones.append(cancelar, reprogramar);
  return acciones;
};

const crearTarjetaVisita = (visita) => {
  const habitacion = leerHabitacion(visita.habitacionId);
  if (!habitacion) return crearNodo("article", "visit-card");
  const tarjeta = crearNodo("article", idReprogramando === visita.id ? "visit-card visit-card--selected" : "visit-card");

  const foto = crearNodo("img", "visit-card__photo");
  foto.src = rutaFotoVisita(habitacion.imagen);
  foto.alt = habitacion.titulo;
  foto.width = 96;
  foto.height = 72;

  const fecha = crearNodo("p", "visit-card__date");
  fecha.append(crearIconoVisita("icon-calendar"), `${fechaLarga(visita.fecha)} · ${visita.hora}`);
  const cuerpo = crearNodo("div", "visit-card__body");
  cuerpo.append(
    crearInsigniaEstado(visita.estado),
    crearNodo("h2", "visit-card__title", habitacion.titulo),
    fecha,
    crearNodo("p", "visit-card__host", textoCon(leerAnfitrion(habitacion)?.verificado ? "solicitudes.anfitrion" : "solicitudes.anfitrionSin", { nombre: nombreAnfitrion(habitacion) }))
  );
  tarjeta.append(foto, cuerpo, crearAccionesVisita(visita));
  return tarjeta;
};

const pintarPestanas = (visitas) => {
  const cantidades = {
    proximas: visitas.filter(FILTROS_PESTANA.proximas).length,
    pendientes: visitas.filter(FILTROS_PESTANA.pendientes).length,
  };
  document.querySelectorAll(".visits__tab").forEach((boton) => {
    const clave = boton.dataset.pestana;
    const activa = clave === pestanaActiva;
    boton.classList.toggle("visits__tab--active", activa);
    if (activa) boton.setAttribute("aria-current", "page");
    else boton.removeAttribute("aria-current");
    boton.textContent = textoCon(`solicitudes.${clave}`, { n: cantidades[clave] ?? 0 });
  });
};

const pintarPanelReprogramar = () => {
  const visita = leerVisitas().find((v) => v.id === idReprogramando);
  const habitacion = visita ? leerHabitacion(visita.habitacionId) : null;
  const panel = porId("reprogramar");
  panel.hidden = !habitacion;
  porId("visitas-layout").classList.toggle("visits__layout--sin-panel", !habitacion);
  if (!habitacion) return;

  porId("reprogramar-texto").textContent = textoCon("reprogramar.actual", {
    habitacion: habitacion.titulo, fecha: fechaLarga(visita.fecha).toLowerCase(), hora: visita.hora,
  });
  porId("etiqueta-reprogramar-mensaje").textContent = textoCon("reprogramar.mensaje", { nombre: nombreAnfitrion(habitacion) });
  const formulario = porId("formulario-reprogramar");
  formulario.reset();
  porId("nueva-fecha").min = hoyISO();
  ["error-nueva-fecha", "error-nueva-hora"].forEach((id) => (porId(id).hidden = true));
};

const pintarSolicitudes = () => {
  const visitas = visitasDelEstudiante();
  pintarPestanas(visitas);
  const visibles = visitas.filter(FILTROS_PESTANA[pestanaActiva]);
  const lista = porId("lista-solicitudes");
  lista.replaceChildren(...visibles.map(crearTarjetaVisita));
  porId("solicitudes-vacio").hidden = visibles.length > 0;
  lista.hidden = visibles.length === 0;
  pintarPanelReprogramar();
};

const iniciarMisSolicitudes = () => {
  document.querySelectorAll(".visits__tab").forEach((boton) =>
    boton.addEventListener("click", () => {
      pestanaActiva = boton.dataset.pestana;
      idParaCancelar = null;
      pintarSolicitudes();
    })
  );

  porId("reprogramar-volver").addEventListener("click", () => {
    idReprogramando = null;
    pintarSolicitudes();
  });

  const formulario = porId("formulario-reprogramar");
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const opciones = { idFecha: "nueva-fecha", nombreHora: "nueva-hora", idErrorFecha: "error-nueva-fecha", idErrorHora: "error-nueva-hora" };
    if (!validarFechaYHora(formulario, opciones)) return;

    const visita = leerVisitas().find((v) => v.id === idReprogramando);
    if (!visita || !puedeModificarVisita(visita)) {
      idReprogramando = null;
      pintarSolicitudes();
      mostrarToast(t("solicitudes.tarde"));
      return;
    }
    reprogramarVisita(visita.id, porId("nueva-fecha").value, formulario.elements["nueva-hora"].value, porId("mensaje-reprogramar").value.trim());
    idReprogramando = null;
    pestanaActiva = "proximas";
    pintarSolicitudes();
    mostrarToast(t("solicitudes.reprogramada"));
  });
  pintarSolicitudes();
};

// ----- Arranque según la pantalla -----
document.addEventListener("DOMContentLoaded", () => {
  const clases = document.body.classList;
  pintarNombreEstudiante();
  if (clases.contains("page-request")) iniciarSolicitarVisita();
  if (clases.contains("page-confirm")) iniciarConfirmacion();
  if (clases.contains("page-visits")) iniciarMisSolicitudes();
});
