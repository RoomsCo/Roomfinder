// Pantallas del anfitrión (15 a 19). Todo lee y escribe localStorage con el contrato del SPEC.
// Nombres con prefijo anfitrion* (comunes) o panel* (pantalla 15): los scripts comparten el ámbito global.

// ===== Textos =====
agregarTextos({
  es_419: {
    "anfitrion.nav.aria": "Navegación del anfitrión",
    "anfitrion.nav.menuAria": "Menú del anfitrión",
    "anfitrion.nav.abrirMenu": "Abrir menú",
    "anfitrion.nav.panel": "Panel",
    "anfitrion.nav.publicaciones": "Publicaciones",
    "anfitrion.nav.solicitudes": "Solicitudes",
    "anfitrion.nav.reportes": "Reportes",
    "anfitrion.nav.ayuda": "Ayuda",
    "anfitrion.nav.cerrarSesion": "Cerrar sesión",
    "anfitrion.saludo": "Hola, {nombre}",
    "anfitrion.menuUsuario": "Tu cuenta",
    "anfitrion.nav.misPublicaciones": "Mis publicaciones",
    "anfitrion.nav.crear": "Crear publicación",
    "anfitrion.estado.disponible": "Disponible",
    "anfitrion.estado.ocupada": "Ocupada",
    "anfitrion.visita.Pendiente": "Pendiente",
    "anfitrion.visita.Confirmada": "Confirmada",
    "anfitrion.visita.Rechazada": "Rechazada",
    "anfitrion.visita.Cancelada": "Cancelada",
    "panel.resumenAria": "Resumen",
    "panel.resumenNinguna": "No tienes solicitudes nuevas por ahora.",
    "panel.resumenUna": "Tienes 1 solicitud nueva en tus publicaciones.",
    "panel.resumenVarias": "Tienes {n} solicitudes nuevas en tus publicaciones.",
    "panel.activas": "Publicaciones activas",
    "panel.nuevas": "Solicitudes nuevas",
    "panel.interesados": "Interesados",
    "panel.semana": "Visitas esta semana",
    "panel.misPublicaciones": "Mis publicaciones",
    "panel.proximasVisitas": "Próximas visitas",
    "panel.precio": "S/ {precio}/mes",
    "panel.interesadoUno": "1 interesado",
    "panel.interesadoVarios": "{n} interesados",
    "panel.nuevaUna": "1 nueva",
    "panel.nuevaVarias": "{n} nuevas",
    "panel.editar": "Editar",
    "panel.marcarOcupada": "Marcar ocupada",
    "panel.marcarDisponible": "Marcar disponible",
    "panel.vacioPublicaciones": "Aún no publicas habitaciones.",
    "panel.publicar": "Publicar habitación",
    "panel.vacioVisitas": "No tienes visitas próximas.",
    "panel.avisoUno": "{nombre} solicitó una visita.",
    "panel.avisoVarios": "{nombre} y {n} personas más solicitaron una visita.",
    "panel.toastOcupada": "«{titulo}» quedó como ocupada.",
    "panel.toastDisponible": "«{titulo}» está disponible otra vez.",
  },
  en_US: {
    "anfitrion.nav.aria": "Host navigation",
    "anfitrion.nav.menuAria": "Host menu",
    "anfitrion.nav.abrirMenu": "Open menu",
    "anfitrion.nav.panel": "Dashboard",
    "anfitrion.nav.publicaciones": "Listings",
    "anfitrion.nav.solicitudes": "Requests",
    "anfitrion.nav.reportes": "Reports",
    "anfitrion.nav.ayuda": "Help",
    "anfitrion.nav.cerrarSesion": "Log out",
    "anfitrion.saludo": "Hi, {nombre}",
    "anfitrion.menuUsuario": "Your account",
    "anfitrion.nav.misPublicaciones": "My listings",
    "anfitrion.nav.crear": "Create listing",
    "anfitrion.estado.disponible": "Available",
    "anfitrion.estado.ocupada": "Taken",
    "anfitrion.visita.Pendiente": "Pending",
    "anfitrion.visita.Confirmada": "Confirmed",
    "anfitrion.visita.Rechazada": "Declined",
    "anfitrion.visita.Cancelada": "Cancelled",
    "panel.resumenAria": "Summary",
    "panel.resumenNinguna": "You have no new requests right now.",
    "panel.resumenUna": "You have 1 new request on your listings.",
    "panel.resumenVarias": "You have {n} new requests on your listings.",
    "panel.activas": "Active listings",
    "panel.nuevas": "New requests",
    "panel.interesados": "Interested",
    "panel.semana": "Visits this week",
    "panel.misPublicaciones": "My listings",
    "panel.proximasVisitas": "Upcoming visits",
    "panel.precio": "S/ {precio}/month",
    "panel.interesadoUno": "1 interested",
    "panel.interesadoVarios": "{n} interested",
    "panel.nuevaUna": "1 new",
    "panel.nuevaVarias": "{n} new",
    "panel.editar": "Edit",
    "panel.marcarOcupada": "Mark as taken",
    "panel.marcarDisponible": "Mark as available",
    "panel.vacioPublicaciones": "You have no listings yet.",
    "panel.publicar": "Publish a room",
    "panel.vacioVisitas": "You have no upcoming visits.",
    "panel.avisoUno": "{nombre} requested a visit.",
    "panel.avisoVarios": "{nombre} and {n} more people requested a visit.",
    "panel.toastOcupada": "“{titulo}” is now marked as taken.",
    "panel.toastDisponible": "“{titulo}” is available again.",
  },
});

// ===== Datos y ayudantes comunes =====
// Sin sesión (al abrir la página directo, o antes de que auth.js proteja las rutas) se usa a Andrea,
// la anfitriona de ejemplo de datos.js, para poder ver las pantallas con datos. Jeremy hace lo mismo con María.
const anfitrionSesion = leerDatos("rf_sesion_actual", null) ?? { id: 2, nombre: "Andrea Ríos", correo: "andrea.rios@gmail.com", rol: "anfitrion" };
const anfitrionRutaImagenes = "../../img/";
let anfitrionTemporizadorToast;

// t() con huecos: anfitrionTexto("panel.precio", { precio: 980 }) → "S/ 980/mes"
const anfitrionTexto = (clave, valores = {}) => t(clave).replace(/\{(\w+)\}/g, (_, nombre) => valores[nombre] ?? "");

// Elige la frase en singular o plural según n
const anfitrionContar = (n, claveUno, claveVarios) => (n === 1 ? t(claveUno) : anfitrionTexto(claveVarios, { n }));

const anfitrionHoy = () => {
  const ahora = new Date();
  return new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

// anfitrionSumarDias("2026-11-29", 6) → "2026-12-05"
const anfitrionSumarDias = (fecha, dias) => {
  const dia = new Date(`${fecha}T00:00:00Z`);
  dia.setUTCDate(dia.getUTCDate() + dias);
  return dia.toISOString().slice(0, 10);
};

const anfitrionFormatoFecha = (fecha, hora) => {
  const local = idiomaActual() === "en_US" ? "en-US" : "es-PE";
  const dia = new Date(`${fecha}T00:00:00`).toLocaleDateString(local, { weekday: "short", day: "numeric", month: "short" });
  return `${dia}, ${hora}`;
};

// Solo las habitaciones del anfitrión de la sesión y las visitas a esas habitaciones
// ----- Compatibilidad -----
const anfitrionCriterios = ["descanso", "visitas", "limpieza", "ruido", "mascotas"];

// reglasDe del SPEC: si el anfitrión vive en la casa (busca roomie), las reglas son las de su perfil,
// iguales en todas sus publicaciones; si solo alquila, cada habitación trae las suyas
const anfitrionReglasDe = (habitacion) => {
  if (!habitacion) return null;
  return habitacion.anfitrionVive
    ? anfitrionBuscarUsuario(habitacion.anfitrionId)?.preferencias ?? null
    : habitacion.reglas ?? null;
};

// La misma regla que calcularCompatibilidad de Jeremy: el estudiante y el anfitrión ven el mismo porcentaje
const anfitrionCoincide = (campo, delEstudiante, regla) => {
  if (campo === "ruido") return delEstudiante === "indiferente" || delEstudiante === regla;
  if (campo === "mascotas") {
    if (delEstudiante === "acepta") return true;
    if (delEstudiante === "sin") return regla === "sin";
    return regla !== "sin"; // "tiene": la casa debe aceptar mascotas
  }
  return delEstudiante === regla;
};

// Devuelve { porcentaje, coinciden: ["descanso", …] } o null si falta alguno de los dos lados
const anfitrionCompatibilidad = (preferencias, reglas) => {
  if (!preferencias || !reglas) return null;
  const coinciden = anfitrionCriterios.filter((campo) => anfitrionCoincide(campo, preferencias[campo], reglas[campo]));
  return { porcentaje: Math.round((coinciden.length / anfitrionCriterios.length) * 100), coinciden };
};

// Avatar con iniciales: el contrato no guarda fotos de las personas. El tono sale del id para que cada uno tenga su color
const anfitrionAvatar = (persona) => {
  const avatar = anfitrionCrear("span", "avatar avatar--iniciales");
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = (persona?.nombre ?? "?").split(" ").slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();
  avatar.style.setProperty("--tono", `${((persona?.id ?? 0) * 67) % 360}`);
  return avatar;
};

const anfitrionMisDatos = () => {
  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales).filter((h) => h.anfitrionId === anfitrionSesion.id);
  const ids = habitaciones.map((h) => h.id);
  const visitas = leerDatos("rf_visitas", visitasIniciales).filter((v) => ids.includes(v.habitacionId));
  return { habitaciones, visitas };
};

const anfitrionBuscarUsuario = (id) => leerDatos("rf_usuarios", usuariosIniciales).find((u) => u.id === id);

const anfitrionCrear = (etiqueta, clase = "", texto = "") => {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== "") elemento.textContent = texto;
  return elemento;
};

// imagen es un archivo de img/ o, si se publicó con foto desde el asistente, una data URL
const anfitrionSrcImagen = (imagen) => (imagen.startsWith("data:") ? imagen : `${anfitrionRutaImagenes}${imagen}`);

const anfitrionIcono = (archivo) => {
  const icono = anfitrionCrear("img");
  icono.src = `${anfitrionRutaImagenes}${archivo}`;
  icono.alt = "";
  icono.width = 14;
  icono.height = 14;
  return icono;
};

const anfitrionEtiquetaVisita = (estado) => {
  const clases = { Pendiente: "badge--teal", Confirmada: "badge--success" };
  return anfitrionCrear("span", `badge ${clases[estado] ?? "badge--muted"}`, t(`anfitrion.visita.${estado}`));
};

const anfitrionEstadoVacio = (texto, accion) => {
  const caja = anfitrionCrear("div", "empty-state");
  caja.append(anfitrionCrear("p", "empty-state__text", texto));
  if (accion) caja.append(accion);
  return caja;
};

const anfitrionMostrarToast = (texto) => {
  const toast = document.querySelector("#anfitrion-toast");
  if (!toast) return;
  toast.textContent = texto;
  toast.classList.add("toast--visible");
  clearTimeout(anfitrionTemporizadorToast);
  anfitrionTemporizadorToast = setTimeout(() => toast.classList.remove("toast--visible"), 3500);
};

const anfitrionPintarUsuario = () => {
  const primerNombre = anfitrionSesion.nombre.split(" ")[0];
  const iniciales = anfitrionSesion.nombre.split(" ").slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();
  const poner = (selector, texto) => {
    const elemento = document.querySelector(selector);
    if (elemento) elemento.textContent = texto;
  };
  poner("#anfitrion-usuario", primerNombre);
  poner("#anfitrion-avatar", iniciales);
  poner("#anfitrion-nombre-completo", anfitrionSesion.nombre);
  poner("#anfitrion-correo", anfitrionSesion.correo ?? "");
  poner("#anfitrion-saludo-menu", anfitrionTexto("anfitrion.saludo", { nombre: primerNombre }));
};

// Cerrar sesión: con auth.js (Santiago) lo hace cerrarSesion() por el atributo data-logout.
// Sin auth.js se borra la sesión aquí y el enlace sigue al login.
const anfitrionConectarSalida = () => {
  if (typeof cerrarSesion === "function") return;
  document.querySelectorAll("[data-logout]").forEach((enlace) => {
    enlace.addEventListener("click", () => guardarDatos("rf_sesion_actual", null));
  });
};

// El menú de la cuenta se cierra al hacer clic fuera o con Escape
const anfitrionConectarMenuUsuario = () => {
  const menu = document.querySelector(".user-menu");
  if (!menu) return;
  document.addEventListener("click", (evento) => {
    if (!menu.contains(evento.target)) menu.open = false;
  });
  menu.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });
};

// ===== 15 Panel =====

// Los 4 indicadores del panel, solo con lo del anfitrión de la sesión.
// interesados: estudiantes distintos (Set) con visita no cancelada.
// semana: pendientes o confirmadas entre hoy y hoy + 6 días ("AAAA-MM-DD" se compara como texto).
const panelCalcularIndicadores = (misHabitaciones, misVisitas) => {
  const activas = misHabitaciones.filter((h) => h.disponible === true).length;
  const nuevas = misVisitas.filter((v) => v.estado === "Pendiente").length;
  const interesados = new Set(misVisitas.filter((v) => v.estado !== "Cancelada").map((v) => v.estudianteId)).size;
  const hoy = anfitrionHoy();
  const limite = anfitrionSumarDias(hoy, 6);
  const semana = misVisitas.filter((v) => ["Pendiente", "Confirmada"].includes(v.estado) && v.fecha >= hoy && v.fecha <= limite).length;

  return { activas, nuevas, interesados, semana };
};

const panelPintarIndicadores = (habitaciones, visitas) => {
  const indicadores = panelCalcularIndicadores(habitaciones, visitas);
  document.querySelector("#panel-activas").textContent = indicadores.activas;
  document.querySelector("#panel-nuevas").textContent = indicadores.nuevas;
  document.querySelector("#panel-interesados").textContent = indicadores.interesados;
  document.querySelector("#panel-semana").textContent = indicadores.semana;

  const nuevas = indicadores.nuevas;
  document.querySelector("#panel-resumen").textContent =
    nuevas === 0 ? t("panel.resumenNinguna") : anfitrionContar(nuevas, "panel.resumenUna", "panel.resumenVarias");
};

const panelCrearPublicacion = (habitacion, visitas) => {
  const suyas = visitas.filter((v) => v.habitacionId === habitacion.id);
  const interesados = new Set(suyas.filter((v) => v.estado !== "Cancelada").map((v) => v.estudianteId)).size;
  const nuevas = suyas.filter((v) => v.estado === "Pendiente").length;

  const tarjeta = anfitrionCrear("article", "listing");

  const foto = anfitrionCrear("img", "listing__photo");
  foto.src = anfitrionSrcImagen(habitacion.imagen);
  foto.alt = habitacion.titulo;
  foto.width = 180;
  foto.height = 110;

  const cuerpo = anfitrionCrear("div", "listing__body");
  const arriba = anfitrionCrear("div", "listing__top");
  const titulo = anfitrionCrear("h3", "listing__title");
  const enlace = anfitrionCrear("a", "", habitacion.titulo);
  enlace.href = `interesados.html?id=${habitacion.id}`;
  titulo.append(enlace);

  const etiqueta = anfitrionCrear("span", `badge ${habitacion.disponible ? "badge--success" : "badge--muted"}`);
  etiqueta.append(
    anfitrionIcono(habitacion.disponible ? "icon-circle-check-success.svg" : "icon-circle-check-muted.svg"),
    t(habitacion.disponible ? "anfitrion.estado.disponible" : "anfitrion.estado.ocupada"),
  );
  arriba.append(titulo, etiqueta);

  const meta = anfitrionCrear(
    "p",
    "listing__meta",
    [
      anfitrionTexto("panel.precio", { precio: habitacion.precio }),
      anfitrionContar(interesados, "panel.interesadoUno", "panel.interesadoVarios"),
      anfitrionContar(nuevas, "panel.nuevaUna", "panel.nuevaVarias"),
    ].join(" · "),
  );

  const acciones = anfitrionCrear("div", "listing__actions");
  const editar = anfitrionCrear("a", "app-button app-button--secondary", t("panel.editar"));
  editar.href = `publicacion.html?id=${habitacion.id}`;
  const cambiar = anfitrionCrear(
    "button",
    `app-button ${habitacion.disponible ? "app-button--danger" : "app-button--primary"}`,
    t(habitacion.disponible ? "panel.marcarOcupada" : "panel.marcarDisponible"),
  );
  cambiar.type = "button";
  cambiar.dataset.disponibleId = habitacion.id;
  acciones.append(editar, cambiar);

  cuerpo.append(arriba, meta, acciones);
  tarjeta.append(foto, cuerpo);
  return tarjeta;
};

const panelPintarPublicaciones = (habitaciones, visitas) => {
  const lista = document.querySelector("#panel-publicaciones");
  if (habitaciones.length === 0) {
    const publicar = anfitrionCrear("a", "app-button app-button--primary", t("panel.publicar"));
    publicar.href = "publicacion.html";
    lista.replaceChildren(anfitrionEstadoVacio(t("panel.vacioPublicaciones"), publicar));
    return;
  }
  lista.replaceChildren(...habitaciones.map((h) => panelCrearPublicacion(h, visitas)));
};

const panelPintarVisitas = (habitaciones, visitas) => {
  const lista = document.querySelector("#panel-visitas");
  const hoy = anfitrionHoy();
  const proximas = visitas
    .filter((v) => ["Pendiente", "Confirmada"].includes(v.estado) && v.fecha >= hoy)
    .sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`))
    .slice(0, 5);

  if (proximas.length === 0) {
    lista.replaceChildren(anfitrionEstadoVacio(t("panel.vacioVisitas")));
    return;
  }

  const filas = anfitrionCrear("ul", "visit-list");
  proximas.forEach((visita) => {
    const estudiante = anfitrionBuscarUsuario(visita.estudianteId);
    const habitacion = habitaciones.find((h) => h.id === visita.habitacionId);
    const fila = anfitrionCrear("li", "visit-row");
    const datos = anfitrionCrear("div", "visit-row__info");
    datos.append(
      anfitrionCrear("p", "visit-row__name", estudiante?.nombre ?? "—"),
      anfitrionCrear("p", "visit-row__meta", `${habitacion.titulo} · ${anfitrionFormatoFecha(visita.fecha, visita.hora)}`),
    );
    fila.append(datos, anfitrionEtiquetaVisita(visita.estado));
    filas.append(fila);
  });
  lista.replaceChildren(filas);
};

const panelPintarAviso = (visitas) => {
  const aviso = document.querySelector("#panel-aviso");
  const pendientes = visitas.filter((v) => v.estado === "Pendiente").sort((a, b) => b.id - a.id);
  aviso.hidden = pendientes.length === 0;
  if (aviso.hidden) return;

  const nombre = anfitrionBuscarUsuario(pendientes[0].estudianteId)?.nombre.split(" ")[0] ?? "—";
  const texto =
    pendientes.length === 1
      ? anfitrionTexto("panel.avisoUno", { nombre })
      : anfitrionTexto("panel.avisoVarios", { nombre, n: pendientes.length - 1 });
  aviso.querySelector("#panel-aviso-texto").textContent = texto;
};

const panelPintar = () => {
  const { habitaciones, visitas } = anfitrionMisDatos();
  document.querySelector("#panel-saludo").textContent = anfitrionTexto("anfitrion.saludo", {
    nombre: anfitrionSesion.nombre.split(" ")[0],
  });
  panelPintarIndicadores(habitaciones, visitas);
  panelPintarPublicaciones(habitaciones, visitas);
  panelPintarVisitas(habitaciones, visitas);
  panelPintarAviso(visitas);
};

const panelCambiarDisponible = (id) => {
  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales);
  const habitacion = habitaciones.find((h) => h.id === id && h.anfitrionId === anfitrionSesion.id);
  if (!habitacion) return;

  habitacion.disponible = !habitacion.disponible;
  guardarDatos("rf_habitaciones", habitaciones);
  if (document.querySelector("#panel-publicaciones")) panelPintar();
  if (document.querySelector("#publicaciones-lista")) publicacionesPintar();

  // El botón se volvió a crear: el foco vuelve al nuevo para no perderse al usar teclado
  document.querySelector(`[data-disponible-id="${id}"]`)?.focus();
  anfitrionMostrarToast(
    anfitrionTexto(habitacion.disponible ? "panel.toastDisponible" : "panel.toastOcupada", { titulo: habitacion.titulo }),
  );
};

// ===== Mis publicaciones =====
agregarTextos({
  es_419: {
    "publicaciones.titulo": "Mis publicaciones",
    "publicaciones.crear": "Crear publicación",
    "publicaciones.filtrar": "Filtrar publicaciones",
    "publicaciones.todas": "Todas",
    "publicaciones.activas": "Activas",
    "publicaciones.pausadas": "Pausadas",
    "publicaciones.resumen": "{activas} activas de {total} · {pendientes} solicitudes por responder",
    "publicaciones.activa": "Activa",
    "publicaciones.pausada": "Pausada",
    "publicaciones.precio": "Precio al mes",
    "publicaciones.solicitudes": "Solicitudes",
    "publicaciones.pendientes": "Por responder",
    "publicaciones.interesados": "Ver interesados",
    "publicaciones.editar": "Editar",
    "publicaciones.pausar": "Pausar",
    "publicaciones.activar": "Activar",
    "publicaciones.viveSi": "Vives en la casa",
    "publicaciones.vacio": "Aún no publicas ninguna habitación.",
    "publicaciones.vacioFiltro": "No hay publicaciones con este filtro.",
  },
  en_US: {
    "publicaciones.titulo": "My listings",
    "publicaciones.crear": "Create listing",
    "publicaciones.filtrar": "Filter listings",
    "publicaciones.todas": "All",
    "publicaciones.activas": "Active",
    "publicaciones.pausadas": "Paused",
    "publicaciones.resumen": "{activas} active of {total} · {pendientes} requests to answer",
    "publicaciones.activa": "Active",
    "publicaciones.pausada": "Paused",
    "publicaciones.precio": "Monthly price",
    "publicaciones.solicitudes": "Requests",
    "publicaciones.pendientes": "To answer",
    "publicaciones.interesados": "See who's interested",
    "publicaciones.editar": "Edit",
    "publicaciones.pausar": "Pause",
    "publicaciones.activar": "Activate",
    "publicaciones.viveSi": "You live there",
    "publicaciones.vacio": "You haven't listed any rooms yet.",
    "publicaciones.vacioFiltro": "No listings match this filter.",
  },
});

const publicacionesCrearTarjeta = (h, visitas) => {
  const suyas = visitas.filter((v) => v.habitacionId === h.id && v.estado !== "Cancelada");
  const pendientes = suyas.filter((v) => v.estado === "Pendiente").length;

  const tarjeta = anfitrionCrear("article", "my-listing");
  const foto = anfitrionCrear("img", "my-listing__photo");
  foto.src = anfitrionSrcImagen(h.imagen);
  foto.alt = "";
  foto.width = 400;
  foto.height = 250;

  const estado = anfitrionCrear("span", `badge my-listing__estado ${h.disponible ? "badge--success" : "badge--muted"}`, t(h.disponible ? "publicaciones.activa" : "publicaciones.pausada"));

  const cuerpo = anfitrionCrear("div", "my-listing__body");
  const lugar = anfitrionCrear("p", "my-listing__lugar");
  lugar.append(anfitrionIcono("icon-map-pin.svg"), [h.distrito, h.campus].filter(Boolean).join(" · "));

  const datos = anfitrionCrear("dl", "my-listing__datos");
  [
    ["publicaciones.precio", reportesSoles(h.precio)],
    ["publicaciones.solicitudes", String(suyas.length)],
    ["publicaciones.pendientes", String(pendientes)],
  ].forEach(([clave, valor]) => {
    const grupo = anfitrionCrear("div");
    grupo.append(anfitrionCrear("dt", "", t(clave)), anfitrionCrear("dd", "", valor));
    datos.append(grupo);
  });

  // Las reglas de la casa como etiquetas: se ve de un vistazo qué pide cada publicación
  const reglas = anfitrionReglasDe(h);
  const etiquetas = anfitrionCrear("ul", "my-listing__reglas");
  if (h.anfitrionVive) etiquetas.append(anfitrionCrear("li", "", t("publicaciones.viveSi")));
  anfitrionCriterios.forEach((campo) => {
    if (reglas?.[campo]) etiquetas.append(anfitrionCrear("li", "", t(`publicacion.regla.${campo}.${reglas[campo]}`)));
  });

  const acciones = anfitrionCrear("div", "my-listing__acciones");
  const editar = anfitrionCrear("a", "app-button app-button--secondary", t("publicaciones.editar"));
  editar.href = `publicacion.html?id=${h.id}`;
  const ver = anfitrionCrear("a", "app-button app-button--secondary", t("publicaciones.interesados"));
  ver.href = `interesados.html?id=${h.id}`;
  const cambiar = anfitrionCrear("button", "my-listing__pausa", t(h.disponible ? "publicaciones.pausar" : "publicaciones.activar"));
  cambiar.type = "button";
  cambiar.dataset.disponibleId = h.id;
  acciones.append(editar, ver, cambiar);

  cuerpo.append(anfitrionCrear("h2", "my-listing__title", h.titulo), lugar, datos, etiquetas, acciones);
  tarjeta.append(foto, estado, cuerpo);
  return tarjeta;
};

const publicacionesPintar = () => {
  const { habitaciones, visitas } = anfitrionMisDatos();
  const activas = habitaciones.filter((h) => h.disponible).length;
  const cuentas = { todas: habitaciones.length, activas, pausadas: habitaciones.length - activas };
  Object.entries(cuentas).forEach(([clave, n]) => {
    document.querySelector(`#publicaciones-cuenta-${clave}`).textContent = n;
  });
  document.querySelector("#publicaciones-resumen").textContent = anfitrionTexto("publicaciones.resumen", {
    activas,
    total: habitaciones.length,
    pendientes: visitas.filter((v) => v.estado === "Pendiente").length,
  });

  const filtro = document.querySelector("#publicaciones-filtros input:checked").value;
  const elegidas = habitaciones.filter((h) => filtro === "todas" || (filtro === "activas") === h.disponible);
  const lista = document.querySelector("#publicaciones-lista");
  if (!elegidas.length) {
    const crear = anfitrionCrear("a", "app-button app-button--primary", t("publicaciones.crear"));
    crear.href = "publicacion.html";
    lista.replaceChildren(anfitrionEstadoVacio(t(habitaciones.length ? "publicaciones.vacioFiltro" : "publicaciones.vacio"), habitaciones.length ? undefined : crear));
    return;
  }
  lista.replaceChildren(...elegidas.map((h) => publicacionesCrearTarjeta(h, visitas)));
};

// ===== 18 Solicitudes =====
agregarTextos({
  es_419: {
    "solicitudes.titulo": "Solicitudes de visita",
    "solicitudes.filtrar": "Filtrar solicitudes",
    "solicitudes.pendientes": "Pendientes",
    "solicitudes.confirmadas": "Confirmadas",
    "solicitudes.rechazadas": "Rechazadas",
    "solicitudes.todas": "Todas",
    "solicitudes.listaAria": "Lista de solicitudes",
    "solicitudes.nota": "Al aceptar, la visita aparece en tu panel y el estudiante la ve como confirmada.",
    "solicitudes.resumenNinguna": "No tienes solicitudes pendientes.",
    "solicitudes.resumenUna": "1 pendiente · responde en menos de 24 h para mantener tu publicación destacada.",
    "solicitudes.resumenVarias": "{n} pendientes · responde en menos de 24 h para mantener tu publicación destacada.",
    "solicitudes.verificada": "Verificada",
    "solicitudes.aceptar": "Aceptar",
    "solicitudes.rechazar": "Rechazar",
    "solicitudes.vacio.Pendiente": "No tienes solicitudes pendientes.",
    "solicitudes.vacio.Confirmada": "Aún no confirmas ninguna visita.",
    "solicitudes.vacio.Rechazada": "No has rechazado ninguna solicitud.",
    "solicitudes.vacio.todas": "Aún no recibes solicitudes de visita.",
    "solicitudes.toastConfirmada": "Visita de {nombre} confirmada.",
    "solicitudes.toastRechazada": "Solicitud de {nombre} rechazada.",
    "solicitudes.compatible": "{p} % compatible",
    "solicitudes.coincide": "Encaja en {n} de 5 reglas de la habitación: {lista}",
    "solicitudes.sinCompatibilidad": "Sin reglas para comparar",
    "solicitudes.cualConviene": "¿Cuál me conviene?",
    "solicitudes.pregunta": "De mis solicitudes pendientes, ¿cuál me conviene más y por qué?",
    "solicitudes.criterio.descanso": "descanso",
    "solicitudes.criterio.visitas": "visitas",
    "solicitudes.criterio.limpieza": "limpieza",
    "solicitudes.criterio.ruido": "ruido",
    "solicitudes.criterio.mascotas": "mascotas",
    "solicitudes.ninguna": "ninguna",
  },
  en_US: {
    "solicitudes.titulo": "Visit requests",
    "solicitudes.filtrar": "Filter requests",
    "solicitudes.pendientes": "Pending",
    "solicitudes.confirmadas": "Confirmed",
    "solicitudes.rechazadas": "Declined",
    "solicitudes.todas": "All",
    "solicitudes.listaAria": "Request list",
    "solicitudes.nota": "Once you accept, the visit shows up on your dashboard and the student sees it as confirmed.",
    "solicitudes.resumenNinguna": "You have no pending requests.",
    "solicitudes.resumenUna": "1 pending · reply within 24 h to keep your listing featured.",
    "solicitudes.resumenVarias": "{n} pending · reply within 24 h to keep your listing featured.",
    "solicitudes.verificada": "Verified",
    "solicitudes.aceptar": "Accept",
    "solicitudes.rechazar": "Decline",
    "solicitudes.vacio.Pendiente": "You have no pending requests.",
    "solicitudes.vacio.Confirmada": "You haven't confirmed any visits yet.",
    "solicitudes.vacio.Rechazada": "You haven't declined any requests.",
    "solicitudes.vacio.todas": "You haven't received any visit requests yet.",
    "solicitudes.toastConfirmada": "{nombre}'s visit confirmed.",
    "solicitudes.toastRechazada": "{nombre}'s request declined.",
    "solicitudes.compatible": "{p}% compatible",
    "solicitudes.coincide": "Matches {n} of 5 house rules: {lista}",
    "solicitudes.sinCompatibilidad": "No rules to compare",
    "solicitudes.cualConviene": "Which one suits me?",
    "solicitudes.pregunta": "Of my pending requests, which one suits me best and why?",
    "solicitudes.criterio.descanso": "sleep",
    "solicitudes.criterio.visitas": "guests",
    "solicitudes.criterio.limpieza": "cleaning",
    "solicitudes.criterio.ruido": "noise",
    "solicitudes.criterio.mascotas": "pets",
    "solicitudes.ninguna": "none",
  },
});

// filtro es el value del chip: "Pendiente", "Confirmada", "Rechazada" o "todas"
const solicitudesFiltrar = (visitas, filtro) => {
  if (filtro === "todas") return visitas;
  return visitas.filter((v) => v.estado === filtro);
};

// Aceptar ("Confirmada") o rechazar ("Rechazada"). Devuelve null si la visita no existe,
// no es de una habitación del anfitrión o ya fue respondida (doble clic, otra pestaña).
const solicitudesCambiarEstado = (id, nuevoEstado) => {
  const visitas = leerDatos("rf_visitas", visitasIniciales);
  const visita = visitas.find((v) => v.id === id);
  const misHabitaciones = anfitrionMisDatos().habitaciones;
  if (!visita || !misHabitaciones.some((h) => h.id === visita.habitacionId) || visita.estado !== "Pendiente") return null;

  visita.estado = nuevoEstado;
  guardarDatos("rf_visitas", visitas);
  return visita;
};

const solicitudesFiltroActual = () => document.querySelector('input[name="estado"]:checked')?.value ?? "Pendiente";

const solicitudesCrearTarjeta = (visita, habitaciones) => {
  const estudiante = anfitrionBuscarUsuario(visita.estudianteId);
  const habitacion = habitaciones.find((h) => h.id === visita.habitacionId);
  const tarjeta = anfitrionCrear("article", "host-request");

  const persona = anfitrionCrear("div", "host-request__person");
  const avatar = anfitrionAvatar(estudiante);
  const nombre = anfitrionCrear("div");
  nombre.append(
    anfitrionCrear("h2", "host-request__name", estudiante?.nombre ?? "—"),
    anfitrionCrear("p", "host-request__career", estudiante?.carrera ?? ""),
  );
  persona.append(avatar, nombre);

  const info = anfitrionCrear("div", "host-request__info");
  const etiquetas = anfitrionCrear("div", "host-request__badges");
  if (estudiante?.verificado) {
    const verificada = anfitrionCrear("span", "badge badge--teal");
    verificada.append(anfitrionIcono("icon-shield-check.svg"), t("solicitudes.verificada"));
    etiquetas.append(verificada);
  }
  etiquetas.append(anfitrionEtiquetaVisita(visita.estado));

  const compatibilidad = anfitrionCompatibilidad(estudiante?.preferencias, anfitrionReglasDe(habitacion));
  const medida = anfitrionCrear("span", "badge host-request__compat");
  if (compatibilidad) {
    const { porcentaje } = compatibilidad;
    medida.classList.add(porcentaje >= 80 ? "host-request__compat--alta" : porcentaje >= 60 ? "host-request__compat--media" : "host-request__compat--baja");
    medida.textContent = anfitrionTexto("solicitudes.compatible", { p: porcentaje });
  } else {
    medida.textContent = t("solicitudes.sinCompatibilidad");
  }
  etiquetas.append(medida);

  const fecha = anfitrionCrear("p", "host-request__date");
  fecha.append(anfitrionIcono("icon-calendar.svg"), `${anfitrionFormatoFecha(visita.fecha, visita.hora)} · ${habitacion?.titulo ?? ""}`);
  info.append(etiquetas, fecha);
  if (compatibilidad) {
    const lista = compatibilidad.coinciden.map((campo) => t(`solicitudes.criterio.${campo}`)).join(", ") || t("solicitudes.ninguna");
    info.append(anfitrionCrear("p", "host-request__match", anfitrionTexto("solicitudes.coincide", { n: compatibilidad.coinciden.length, lista })));
  }
  if (visita.mensaje) info.append(anfitrionCrear("p", "host-request__message", `“${visita.mensaje}”`));

  tarjeta.append(persona, info);

  if (visita.estado === "Pendiente") {
    const acciones = anfitrionCrear("div", "host-request__actions");
    const rechazar = anfitrionCrear("button", "host-request__reject", t("solicitudes.rechazar"));
    rechazar.type = "button";
    rechazar.dataset.accion = "Rechazada";
    rechazar.dataset.visitaId = visita.id;
    const aceptar = anfitrionCrear("button", "app-button app-button--primary", t("solicitudes.aceptar"));
    aceptar.type = "button";
    aceptar.dataset.accion = "Confirmada";
    aceptar.dataset.visitaId = visita.id;
    acciones.append(rechazar, aceptar);
    tarjeta.append(acciones);
  }
  return tarjeta;
};

const solicitudesPintar = () => {
  const { habitaciones, visitas } = anfitrionMisDatos();
  const ordenadas = [...visitas].sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`));

  ["Pendiente", "Confirmada", "Rechazada", "todas"].forEach((filtro) => {
    const cuenta = document.querySelector(`#solicitudes-cuenta-${filtro}`);
    if (cuenta) cuenta.textContent = solicitudesFiltrar(ordenadas, filtro).length;
  });

  const pendientes = solicitudesFiltrar(ordenadas, "Pendiente").length;
  document.querySelector("#solicitudes-resumen").textContent =
    pendientes === 0 ? t("solicitudes.resumenNinguna") : anfitrionContar(pendientes, "solicitudes.resumenUna", "solicitudes.resumenVarias");

  const filtro = solicitudesFiltroActual();
  const lista = document.querySelector("#solicitudes-lista");
  const elegidas = solicitudesFiltrar(ordenadas, filtro);
  if (elegidas.length === 0) {
    lista.replaceChildren(anfitrionEstadoVacio(t(`solicitudes.vacio.${filtro}`)));
    return;
  }
  lista.replaceChildren(...elegidas.map((v) => solicitudesCrearTarjeta(v, habitaciones)));
};

const solicitudesResponder = (boton) => {
  const tarjetas = [...document.querySelectorAll("#solicitudes-lista .host-request")];
  const posicion = tarjetas.indexOf(boton.closest(".host-request"));
  const visita = solicitudesCambiarEstado(Number(boton.dataset.visitaId), boton.dataset.accion);
  if (!visita) return;

  solicitudesPintar();
  // La tarjeta puede desaparecer del filtro: el foco pasa a la siguiente o, si no hay, al filtro elegido
  const siguientes = document.querySelectorAll("#solicitudes-lista .host-request");
  const destino = siguientes[Math.min(posicion, siguientes.length - 1)]?.querySelector("button") ?? document.querySelector('input[name="estado"]:checked');
  destino?.focus();

  const nombre = anfitrionBuscarUsuario(visita.estudianteId)?.nombre.split(" ")[0] ?? "";
  anfitrionMostrarToast(anfitrionTexto(visita.estado === "Confirmada" ? "solicitudes.toastConfirmada" : "solicitudes.toastRechazada", { nombre }));
};

// ===== 17 Interesados =====
agregarTextos({
  es_419: {
    "interesados.titulo": "Interesados · {titulo}",
    "interesados.instruccion": "Selecciona al menos 2 perfiles para comparar.",
    "interesados.resumir": "Resumir con IA",
    "interesados.perfiles": "Perfiles interesados",
    "interesados.responder": "Responder solicitudes",
    "interesados.seleccionado": "Seleccionado",
    "interesados.seleccionar": "Seleccionar",
    "interesados.verificado": "Verificado",
    "interesados.sinVerificar": "Sin verificar",
    "interesados.visita": "Visita: {fecha} · {estado}",
    "interesados.faltaUno": "Elige 1 perfil más para comparar.",
    "interesados.ninguno": "Elige 2 o más perfiles para ver la comparación.",
    "interesados.comparando": "Comparando {n} perfiles.",
    "interesados.vacio": "Nadie ha pedido visita a esta habitación todavía.",
    "interesados.sinHabitacion": "Aún no publicas habitaciones.",
    "interesados.caption": "Comparación de perfiles interesados",
    "interesados.criterio": "Criterio",
    "interesados.fila.verificacion": "Verificación",
    "interesados.fila.horario": "Horario",
    "interesados.fila.descanso": "Descanso",
    "interesados.fila.limpieza": "Limpieza",
    "interesados.fila.ruido": "Ruido",
    "interesados.fila.visitas": "Visitas",
    "interesados.fila.mascotas": "Mascotas",
    "interesados.fila.visita": "Su visita",
    "interesados.tuRegla": "Reglas de la habitación",
    "interesados.fila.compatibilidad": "Compatibilidad",
    "interesados.completa": "Completa",
    "interesados.pendiente": "Pendiente",
    "interesados.pref.descanso.antes-23": "Antes de las 23:00",
    "interesados.pref.descanso.23-01": "Entre 23:00 y 01:00",
    "interesados.pref.descanso.despues-01": "Después de la 01:00",
    "interesados.pref.visitas.nunca": "Nunca",
    "interesados.pref.visitas.ocasionales": "Ocasionales",
    "interesados.pref.visitas.frecuentes": "Frecuentes",
    "interesados.pref.limpieza.diaria": "Diaria",
    "interesados.pref.limpieza.2-semana": "2 veces por semana",
    "interesados.pref.limpieza.semanal": "Semanal",
    "interesados.pref.ruido.bajo": "Bajo",
    "interesados.pref.ruido.moderado": "Moderado",
    "interesados.pref.ruido.indiferente": "Indiferente",
    "interesados.pref.mascotas.tiene": "Tiene mascota",
    "interesados.pref.mascotas.acepta": "Acepta mascotas",
    "interesados.pref.mascotas.sin": "Prefiere sin mascotas",
    "interesados.pregunta": "Resume a los interesados de mi habitación \"{titulo}\" (id {id}) y dime quién encaja mejor.",
  },
  en_US: {
    "interesados.titulo": "Interested · {titulo}",
    "interesados.instruccion": "Select at least 2 profiles to compare.",
    "interesados.resumir": "Summarize with AI",
    "interesados.perfiles": "Interested profiles",
    "interesados.responder": "Answer requests",
    "interesados.seleccionado": "Selected",
    "interesados.seleccionar": "Select",
    "interesados.verificado": "Verified",
    "interesados.sinVerificar": "Not verified",
    "interesados.visita": "Visit: {fecha} · {estado}",
    "interesados.faltaUno": "Choose 1 more profile to compare.",
    "interesados.ninguno": "Choose 2 or more profiles to see the comparison.",
    "interesados.comparando": "Comparing {n} profiles.",
    "interesados.vacio": "Nobody has requested a visit to this room yet.",
    "interesados.sinHabitacion": "You haven't listed any rooms yet.",
    "interesados.caption": "Comparison of interested profiles",
    "interesados.criterio": "Criterion",
    "interesados.fila.verificacion": "Verification",
    "interesados.fila.horario": "Schedule",
    "interesados.fila.descanso": "Bedtime",
    "interesados.fila.limpieza": "Cleaning",
    "interesados.fila.ruido": "Noise",
    "interesados.fila.visitas": "Guests",
    "interesados.fila.mascotas": "Pets",
    "interesados.fila.visita": "Their visit",
    "interesados.tuRegla": "House rules",
    "interesados.fila.compatibilidad": "Compatibility",
    "interesados.completa": "Complete",
    "interesados.pendiente": "Pending",
    "interesados.pref.descanso.antes-23": "Before 11 pm",
    "interesados.pref.descanso.23-01": "Between 11 pm and 1 am",
    "interesados.pref.descanso.despues-01": "After 1 am",
    "interesados.pref.visitas.nunca": "Never",
    "interesados.pref.visitas.ocasionales": "Occasional",
    "interesados.pref.visitas.frecuentes": "Frequent",
    "interesados.pref.limpieza.diaria": "Daily",
    "interesados.pref.limpieza.2-semana": "Twice a week",
    "interesados.pref.limpieza.semanal": "Weekly",
    "interesados.pref.ruido.bajo": "Low",
    "interesados.pref.ruido.moderado": "Moderate",
    "interesados.pref.ruido.indiferente": "Doesn't mind",
    "interesados.pref.mascotas.tiene": "Has a pet",
    "interesados.pref.mascotas.acepta": "Fine with pets",
    "interesados.pref.mascotas.sin": "Prefers no pets",
    "interesados.pregunta": "Summarize the people interested in my room \"{titulo}\" (id {id}) and tell me who fits best.",
  },
});

// Ids de los estudiantes marcados. Se guarda aparte para no perder la selección al repintar
const interesadosElegidos = new Set();
let interesadosPrimeraVez = true;

// Visitas no canceladas de una habitación, de la más próxima a la más lejana
const interesadosVisitasDe = (visitas, habitacionId) =>
  visitas
    .filter((v) => v.habitacionId === habitacionId && v.estado !== "Cancelada")
    .sort((a, b) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`));
// La habitación sale de la URL (?id=1, como en el enlace del panel). Si no viene, la primera
const interesadosHabitacion = (habitaciones) => {
  const id = Number(new URLSearchParams(location.search).get("id"));
  return habitaciones.find((h) => h.id === id) ?? habitaciones[0];
};

// Un estudiante puede tener 2 visitas (una rechazada y otra nueva): se queda la primera
const interesadosUnoPorPersona = (visitas) => {
  const vistos = new Set();
  return visitas.filter((v) => {
    if (vistos.has(v.estudianteId)) return false;
    vistos.add(v.estudianteId);
    return true;
  });
};

const interesadosPreferencia = (estudiante, campo) => interesadosValor(estudiante.preferencias, campo);

const interesadosValor = (preferencias, campo) => {
  const valor = preferencias?.[campo];
  return valor ? t(`interesados.pref.${campo}.${valor}`) : "—";
};

const interesadosCrearTarjeta = (visita, estudiante) => {
  const id = `candidato-${estudiante.id}`;
  const tarjeta = anfitrionCrear("label", "candidate");
  tarjeta.htmlFor = id;

  const casilla = anfitrionCrear("input", "candidate__input");
  casilla.type = "checkbox";
  casilla.id = id;
  casilla.name = "candidatos";
  casilla.value = estudiante.id;
  casilla.checked = interesadosElegidos.has(estudiante.id);

  const arriba = anfitrionCrear("span", "candidate__top");
  const estado = anfitrionCrear("span", "badge badge--teal candidate__state");
  estado.append(
    anfitrionIcono("icon-circle-check.svg"),
    anfitrionCrear("span", "candidate__on", t("interesados.seleccionado")),
    anfitrionCrear("span", "candidate__off", t("interesados.seleccionar")),
  );
  arriba.append(anfitrionCrear("span", "candidate__name", estudiante.nombre), estado);

  const datos = [
    t(estudiante.verificado ? "interesados.verificado" : "interesados.sinVerificar"),
    estudiante.horario,
    estudiante.carrera,
  ].filter(Boolean);

  tarjeta.append(
    casilla,
    arriba,
    anfitrionCrear("span", "candidate__meta", datos.join(" · ")),
    anfitrionCrear(
      "span",
      "candidate__visit",
      anfitrionTexto("interesados.visita", { fecha: anfitrionFormatoFecha(visita.fecha, visita.hora), estado: t(`anfitrion.visita.${visita.estado}`) }),
    ),
  );
  return tarjeta;
};

const interesadosCrearTabla = (filas, habitacion) => {
  const tabla = anfitrionCrear("table", "data-table__table");
  const titulo = anfitrionCrear("caption", "sr-only", t("interesados.caption"));

  // Las reglas de la habitación (las de la 16, o las de ejemplo) van en la primera columna para comparar
  const reglasCasa = anfitrionReglasDe(habitacion);
  const conReglas = Boolean(reglasCasa);

  const cabecera = anfitrionCrear("tr");
  const criterio = anfitrionCrear("th", "", t("interesados.criterio"));
  criterio.scope = "col";
  cabecera.append(criterio);
  if (conReglas) {
    const reglas = anfitrionCrear("th", "interesados__reglas", t("interesados.tuRegla"));
    reglas.scope = "col";
    cabecera.append(reglas);
  }
  filas.forEach(({ estudiante }) => {
    const celda = anfitrionCrear("th", "", estudiante.nombre.split(" ")[0]);
    celda.scope = "col";
    cabecera.append(celda);
  });
  const thead = anfitrionCrear("thead");
  thead.append(cabecera);

  const criterios = [
    ["verificacion", (e) => t(e.verificado ? "interesados.completa" : "interesados.pendiente")],
    ["horario", (e) => e.horario ?? "—"],
    ["descanso", (e) => interesadosPreferencia(e, "descanso")],
    ["limpieza", (e) => interesadosPreferencia(e, "limpieza")],
    ["ruido", (e) => interesadosPreferencia(e, "ruido")],
    ["visitas", (e) => interesadosPreferencia(e, "visitas")],
    ["mascotas", (e) => interesadosPreferencia(e, "mascotas")],
    ["visita", (e, v) => anfitrionFormatoFecha(v.fecha, v.hora)],
    ["compatibilidad", (e) => {
      const c = anfitrionCompatibilidad(e.preferencias, reglasCasa);
      return c ? anfitrionTexto("solicitudes.compatible", { p: c.porcentaje }) : "—";
    }],
  ];
  const tbody = anfitrionCrear("tbody");
  criterios.forEach(([clave, valor]) => {
    const fila = anfitrionCrear("tr");
    const nombre = anfitrionCrear("th", "", t(`interesados.fila.${clave}`));
    nombre.scope = "row";
    fila.append(nombre);
    if (conReglas) {
      const campo = ["descanso", "limpieza", "ruido", "visitas", "mascotas"].includes(clave);
      fila.append(anfitrionCrear("td", "interesados__reglas", campo ? interesadosValor(reglasCasa, clave) : "—"));
    }
    fila.append(...filas.map(({ estudiante, visita }) => anfitrionCrear("td", "", valor(estudiante, visita))));
    tbody.append(fila);
  });

  tabla.append(titulo, thead, tbody);
  return tabla;
};

const interesadosPintar = () => {
  const { habitaciones, visitas } = anfitrionMisDatos();
  const habitacion = interesadosHabitacion(habitaciones);
  const lista = document.querySelector("#interesados-lista");
  const leyenda = lista.querySelector("legend");
  const comparacion = document.querySelector("#interesados-comparacion");
  const estado = document.querySelector("#interesados-estado");
  const resumir = document.querySelector("#interesados-resumir");

  if (!habitacion) {
    document.querySelector("#interesados-titulo").textContent = t("panel.misPublicaciones");
    lista.replaceChildren(leyenda, anfitrionEstadoVacio(t("interesados.sinHabitacion")));
    comparacion.hidden = true;
    resumir.hidden = true;
    estado.textContent = "";
    return;
  }

  document.querySelector("#interesados-titulo").textContent = anfitrionTexto("interesados.titulo", { titulo: habitacion.titulo });

  const filas = interesadosUnoPorPersona(interesadosVisitasDe(visitas, habitacion.id))
    .map((visita) => ({ visita, estudiante: anfitrionBuscarUsuario(visita.estudianteId) }))
    .filter((fila) => fila.estudiante);

  resumir.hidden = filas.length === 0;
  if (filas.length === 0) {
    lista.replaceChildren(leyenda, anfitrionEstadoVacio(t("interesados.vacio")));
    comparacion.hidden = true;
    estado.textContent = "";
    return;
  }

  // La primera vez se marcan los 2 primeros para que la tabla no arranque vacía
  if (interesadosPrimeraVez) {
    filas.slice(0, 2).forEach((fila) => interesadosElegidos.add(fila.estudiante.id));
    interesadosPrimeraVez = false;
  }

  lista.replaceChildren(leyenda, ...filas.map((fila) => interesadosCrearTarjeta(fila.visita, fila.estudiante)));

  const elegidas = filas.filter((fila) => interesadosElegidos.has(fila.estudiante.id));
  if (elegidas.length < 2) {
    estado.textContent = t(elegidas.length === 1 ? "interesados.faltaUno" : "interesados.ninguno");
    comparacion.hidden = true;
    return;
  }
  estado.textContent = anfitrionTexto("interesados.comparando", { n: elegidas.length });
  comparacion.hidden = false;
  comparacion.replaceChildren(interesadosCrearTabla(elegidas, habitacion));
};

// El asistente (agent.js) escucha este evento: abre el chat y manda la pregunta
const interesadosResumirConIA = () => {
  const habitacion = interesadosHabitacion(anfitrionMisDatos().habitaciones);
  if (!habitacion) return;
  const pregunta = anfitrionTexto("interesados.pregunta", { titulo: habitacion.titulo, id: habitacion.id });
  document.dispatchEvent(new CustomEvent("rf:preguntar-asistente", { detail: pregunta }));
};

// ===== 19 Reportes =====
agregarTextos({
  es_419: {
    "reportes.titulo": "Demanda en tu zona",
    "reportes.subtitulo": "Solicitudes de visita de los estudiantes en RoomFinder.",
    "reportes.preguntar": "Preguntar a la IA",
    "reportes.mapaTitulo": "Dónde están las habitaciones",
    "reportes.leyendaMia": "Tus habitaciones",
    "reportes.leyendaOtra": "Otras en RoomFinder",
    "reportes.leyendaUni": "Universidades",
    "reportes.mapaCargando": "Cargando el mapa…",
    "reportes.mapaError": "No se pudo cargar el mapa. Ábrelo con netlify dev o en la versión publicada.",
    "reportes.mapaNota": "Ubicación aproximada: cada habitación se muestra en su distrito, no en su dirección exacta.",
    "reportes.mapaHabitacion": "S/ {precio} al mes · {n} solicitudes",
    "reportes.porDistrito": "Solicitudes por distrito",
    "reportes.porPrecio": "Qué precio buscan",
    "reportes.barraAria": "{nombre}: {n} solicitudes",
    "reportes.miasTitulo": "Tus habitaciones frente al mercado",
    "reportes.solicitudes": "Solicitudes",
    "reportes.tuPrecio": "Tu precio",
    "reportes.promedioDe": "Promedio en {distrito}: {precio}",
    "reportes.tuyoEn": "Tú: {precio}",
    "reportes.reglaAria": "Tu precio {tuyo} frente a un promedio de {promedio} en {distrito}",
    "reportes.sinHabitaciones": "Aún no publicas habitaciones.",
    "reportes.sobre": "{p} % sobre el promedio del distrito.",
    "reportes.bajo": "{p} % bajo el promedio del distrito.",
    "reportes.igual": "Igual al promedio del distrito.",
    "reportes.pregunta": "¿Cómo va la demanda por distrito y qué me recomiendas para mis habitaciones?",
  },
  en_US: {
    "reportes.titulo": "Demand in your area",
    "reportes.subtitulo": "Visit requests from students on RoomFinder.",
    "reportes.preguntar": "Ask the AI",
    "reportes.mapaTitulo": "Where the rooms are",
    "reportes.leyendaMia": "Your rooms",
    "reportes.leyendaOtra": "Other rooms on RoomFinder",
    "reportes.leyendaUni": "Universities",
    "reportes.mapaCargando": "Loading the map…",
    "reportes.mapaError": "The map couldn't load. Open it with netlify dev or on the published site.",
    "reportes.mapaNota": "Approximate location: each room is shown in its district, not at its exact address.",
    "reportes.mapaHabitacion": "S/ {precio} per month · {n} requests",
    "reportes.porDistrito": "Requests by district",
    "reportes.porPrecio": "Price students look for",
    "reportes.barraAria": "{nombre}: {n} requests",
    "reportes.miasTitulo": "Your rooms against the market",
    "reportes.solicitudes": "Requests",
    "reportes.tuPrecio": "Your price",
    "reportes.promedioDe": "Average in {distrito}: {precio}",
    "reportes.tuyoEn": "You: {precio}",
    "reportes.reglaAria": "Your price {tuyo} against an average of {promedio} in {distrito}",
    "reportes.sinHabitaciones": "You haven't listed any rooms yet.",
    "reportes.sobre": "{p}% above the district average.",
    "reportes.bajo": "{p}% below the district average.",
    "reportes.igual": "Same as the district average.",
    "reportes.pregunta": "How is demand by district going, and what do you recommend for my rooms?",
  },
});

// Cuenta cuántas visitas caen en cada grupo: { "Santiago de Surco": 5, "San Borja": 1 }
const reportesContar = (habitaciones, visitas, grupo) => {
  const conteo = {};
  visitas.forEach((v) => {
    const h = habitaciones.find((habitacion) => habitacion.id === v.habitacionId);
    if (!h) return;
    conteo[grupo(h)] = (conteo[grupo(h)] ?? 0) + 1;
  });
  return conteo;
};

// Los mismos rangos que usa el asistente en ver_reportes
const reportesRangos = [
  { nombre: "Menos de S/ 800", hasta: 800 },
  { nombre: "S/ 800 a 999", hasta: 1000 },
  { nombre: "S/ 1000 a 1199", hasta: 1200 },
  { nombre: "S/ 1200 o más", hasta: Infinity },
];
const reportesRangoDe = (h) => reportesRangos.find((r) => h.precio < r.hasta).nombre;

const reportesSoles = (monto) => `S/ ${Math.round(monto).toLocaleString(idiomaActual() === "en_US" ? "en-US" : "es-PE")}`;

const reportesPromedio = (numeros) => numeros.reduce((suma, n) => suma + n, 0) / numeros.length;

// Barras horizontales: [{ nombre, n }]. La de más solicitudes va en azul
const reportesPintarBarras = (selector, filas) => {
  const maximo = Math.max(1, ...filas.map((f) => f.n));
  const masAlta = Math.max(...filas.map((f) => f.n));
  const items = filas.map((fila) => {
    const item = anfitrionCrear("li", "hbars__item");
    if (fila.n > 0 && fila.n === masAlta) item.classList.add("hbars__item--top");
    item.setAttribute("aria-label", anfitrionTexto("reportes.barraAria", { nombre: fila.nombre, n: fila.n }));
    const pista = anfitrionCrear("span", "hbars__track");
    const barra = anfitrionCrear("span", "hbars__bar");
    barra.style.setProperty("--ancho", `${(fila.n / maximo) * 100}%`);
    pista.append(barra);
    const partes = [anfitrionCrear("span", "hbars__label", fila.nombre), pista, anfitrionCrear("span", "hbars__value", String(fila.n))];
    partes.forEach((parte) => parte.setAttribute("aria-hidden", "true"));
    item.append(...partes);
    return item;
  });
  document.querySelector(selector).replaceChildren(...items);
};

// Una tarjeta por habitación del anfitrión: solicitudes, su precio y dónde cae en el rango de su distrito
const reportesPintarMias = (habitaciones, visitas, misHabitaciones) => {
  const lista = document.querySelector("#reportes-mias");
  if (!misHabitaciones.length) {
    lista.replaceChildren(anfitrionCrear("li", "market__veredicto", t("reportes.sinHabitaciones")));
    return;
  }
  lista.replaceChildren(
    ...misHabitaciones.map((h) => {
      const precios = habitaciones.filter((otra) => otra.distrito === h.distrito).map((otra) => otra.precio);
      const promedio = reportesPromedio(precios);
      // El rango va un 20 % más allá del más barato y del más caro, para que las marcas no queden pegadas al borde
      const minimo = Math.min(...precios) * 0.8;
      const maximo = Math.max(...precios) * 1.2;
      const posicion = (precio) => `${((precio - minimo) / (maximo - minimo)) * 100}%`;
      const diferencia = Math.round(((h.precio - promedio) / promedio) * 100);

      const item = anfitrionCrear("li", "market__item");
      const datos = anfitrionCrear("dl", "market__datos");
      [
        ["reportes.solicitudes", String(visitas.filter((v) => v.habitacionId === h.id).length)],
        ["reportes.tuPrecio", reportesSoles(h.precio)],
      ].forEach(([clave, valor]) => {
        const grupo = anfitrionCrear("div");
        grupo.append(anfitrionCrear("dt", "", t(clave)), anfitrionCrear("dd", "", valor));
        datos.append(grupo);
      });

      const regla = anfitrionCrear("div", "market__regla");
      regla.setAttribute("role", "img");
      regla.setAttribute("aria-label", anfitrionTexto("reportes.reglaAria", { tuyo: reportesSoles(h.precio), promedio: reportesSoles(promedio), distrito: h.distrito }));
      const marcaPromedio = anfitrionCrear("span", "market__marca market__marca--promedio");
      marcaPromedio.style.setProperty("--pos", posicion(promedio));
      const marcaTuya = anfitrionCrear("span", "market__marca market__marca--tuya");
      marcaTuya.style.setProperty("--pos", posicion(h.precio));
      regla.append(marcaPromedio, marcaTuya);

      // Leyenda de la regla: el punto azul eres tú, el gris es el promedio del distrito
      const extremos = anfitrionCrear("p", "market__extremos");
      const tuyo = anfitrionCrear("span", "market__clave market__clave--tuya", anfitrionTexto("reportes.tuyoEn", { precio: reportesSoles(h.precio) }));
      const medio = anfitrionCrear("span", "market__clave market__clave--promedio", anfitrionTexto("reportes.promedioDe", { distrito: h.distrito, precio: reportesSoles(promedio) }));
      extremos.append(tuyo, medio);
      const clave = diferencia > 0 ? "reportes.sobre" : diferencia < 0 ? "reportes.bajo" : "reportes.igual";

      item.append(
        anfitrionCrear("h3", "market__title", h.titulo),
        datos,
        regla,
        extremos,
        anfitrionCrear("p", "market__veredicto", anfitrionTexto(clave, { p: Math.abs(diferencia) })),
      );
      return item;
    }),
  );
};

// ----- Mapa (Google Maps JavaScript API) -----
// El contrato no guarda coordenadas: cada habitación se ubica en el centro de su distrito, con un
// pequeño desplazamiento según su id para que dos del mismo distrito no queden una encima de otra.
// Coordenadas aproximadas, tomadas de Google Maps.
const mapaCentroDistrito = {
  "Santiago de Surco": { lat: -12.1391, lng: -76.9927 },
  "San Borja": { lat: -12.1066, lng: -77.0024 },
  Miraflores: { lat: -12.1211, lng: -77.0297 },
  "San Isidro": { lat: -12.0977, lng: -77.0365 },
  "La Molina": { lat: -12.0862, lng: -76.9358 },
  "San Miguel": { lat: -12.0776, lng: -77.0901 },
  Barranco: { lat: -12.1486, lng: -77.0213 },
  Lince: { lat: -12.0852, lng: -77.0356 },
  "Jesús María": { lat: -12.0763, lng: -77.0482 },
  Chorrillos: { lat: -12.1690, lng: -77.0207 },
  "Pueblo Libre": { lat: -12.0748, lng: -77.0631 },
};
const mapaLima = { lat: -12.105, lng: -77.02 };

const mapaUniversidades = [
  { nombre: "UPC Monterrico", lat: -12.1040, lng: -76.9630 },
  { nombre: "UPC San Isidro", lat: -12.0874, lng: -77.0500 },
  { nombre: "UPC San Miguel", lat: -12.0773, lng: -77.0935 },
  { nombre: "UPC Villa", lat: -12.1975, lng: -77.0090 },
  { nombre: "UPN Breña", lat: -12.0590, lng: -77.0500 },
  { nombre: "Universidad de Lima", lat: -12.0848, lng: -76.9710 },
  { nombre: "PUCP", lat: -12.0689, lng: -77.0790 },
  { nombre: "UNMSM", lat: -12.0560, lng: -77.0844 },
  { nombre: "USIL La Molina", lat: -12.0758, lng: -76.9563 },
];

const mapaPosicion = (h) => {
  if (Number.isFinite(h.lat) && Number.isFinite(h.lng)) return { lat: h.lat, lng: h.lng };
  const centro = mapaCentroDistrito[h.distrito] ?? mapaLima;
  const angulo = (h.id * 137.5 * Math.PI) / 180; // ángulo áureo: reparte los puntos en espiral sin chocar
  const radio = 0.004 + (h.id % 5) * 0.0015;
  return { lat: centro.lat + Math.sin(angulo) * radio, lng: centro.lng + Math.cos(angulo) * radio };
};

// Pide la clave a netlify/functions/mapa.js y carga el script de Google una sola vez
let mapaGoogle = null;
const mapaCargarGoogle = () => {
  mapaGoogle ??= fetch("/.netlify/functions/mapa")
    .then((respuesta) => (respuesta.ok ? respuesta.json() : Promise.reject(new Error("sin clave"))))
    .then(({ clave }) => new Promise((resolver, rechazar) => {
      window.mapaListo = () => resolver(window.google.maps);
      window.gm_authFailure = () => rechazar(new Error("Google rechazó la clave")); // lo llama Google si la clave falla
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(clave)}&loading=async&libraries=marker&language=${idiomaActual() === "en_US" ? "en" : "es"}&callback=mapaListo`;
      script.async = true;
      script.onerror = () => rechazar(new Error("no cargó el script"));
      document.head.append(script);
    }));
  return mapaGoogle;
};

// Un pin de color; las universidades llevan un birrete
const mapaPin = (maps, tipo) => {
  const colores = { mia: "#2563EB", otra: "#57534E", uni: "#0F766E" };
  return new maps.marker.PinElement({
    background: colores[tipo],
    borderColor: "#FFFFFF",
    glyphColor: "#FFFFFF",
    glyphText: tipo === "uni" ? "🎓" : undefined,
    scale: tipo === "uni" ? 0.9 : 1.1,
  });
};

const mapaInfo = (titulo, detalle) => {
  const caja = anfitrionCrear("div", "report-map__info");
  caja.append(anfitrionCrear("strong", "", titulo));
  if (detalle) caja.append(anfitrionCrear("span", "", detalle));
  return caja;
};

const mapaMontar = async (contenedor, { habitaciones, visitas, misIds, centro }) => {
  const estado = contenedor.querySelector(".report-map__estado");
  let maps;
  try {
    maps = await mapaCargarGoogle();
  } catch {
    if (estado) estado.textContent = t("reportes.mapaError");
    return;
  }
  const mapa = new maps.Map(contenedor, {
    center: centro ?? mapaLima,
    zoom: centro ? 14 : 12,
    mapId: "DEMO_MAP_ID", // necesario para los marcadores avanzados
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: true,
  });
  const ventana = new maps.InfoWindow();
  const agregar = (posicion, tipo, titulo, detalle) => {
    const marcador = new maps.marker.AdvancedMarkerElement({ map: mapa, position: posicion, title: titulo, content: mapaPin(maps, tipo), gmpClickable: true });
    marcador.addEventListener("gmp-click", () => {
      ventana.setContent(mapaInfo(titulo, detalle));
      ventana.open({ map: mapa, anchor: marcador });
    });
  };

  mapaUniversidades.forEach((u) => agregar({ lat: u.lat, lng: u.lng }, "uni", u.nombre, ""));
  habitaciones.forEach((h) => {
    const n = visitas.filter((v) => v.habitacionId === h.id).length;
    agregar(mapaPosicion(h), misIds.includes(h.id) ? "mia" : "otra", h.titulo, anfitrionTexto("reportes.mapaHabitacion", { precio: h.precio, n }));
  });
};

let reportesMapaMontado = false;

const reportesPintar = () => {
  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales);
  const visitas = leerDatos("rf_visitas", visitasIniciales).filter((v) => v.estado !== "Cancelada");
  const misHabitaciones = habitaciones.filter((h) => h.anfitrionId === anfitrionSesion.id);
  const misIds = misHabitaciones.map((h) => h.id);

  const porDistrito = reportesContar(habitaciones, visitas, (h) => h.distrito);
  const distritos = [...new Set(habitaciones.map((h) => h.distrito))]
    .map((nombre) => ({ nombre, n: porDistrito[nombre] ?? 0 }))
    .sort((a, b) => b.n - a.n);
  reportesPintarBarras("#reportes-barras", distritos);

  const porRango = reportesContar(habitaciones, visitas, reportesRangoDe);
  reportesPintarBarras("#reportes-rangos", reportesRangos.map((r) => ({ nombre: r.nombre, n: porRango[r.nombre] ?? 0 })));

  reportesPintarMias(habitaciones, visitas, misHabitaciones);

  // El mapa se monta una vez; volver a cargarlo en cada cambio de datos gastaría cargas de la API
  if (!reportesMapaMontado) {
    reportesMapaMontado = true;
    mapaMontar(document.querySelector("#reportes-mapa"), { habitaciones, visitas, misIds });
  }
};

// ===== 16 Publicación =====
agregarTextos({
  es_419: {
    "publicacion.tituloCrear": "Crear publicación",
    "publicacion.tituloEditar": "Editar publicación",
    "publicacion.subtitulo": "Los estudiantes verán estos datos al buscar habitación.",
    "publicacion.noEncontrada": "No encontramos esa publicación entre las tuyas. Puedes crear una nueva.",
    "publicacion.foto": "Elegir foto",
    "publicacion.fotoCambiar": "Cambiar foto",
    "publicacion.fotoAyuda": "Opcional. Si no eliges una, se usa una foto de ejemplo.",
    "publicacion.fotoError": "No pude abrir esa imagen. Prueba con una foto JPG o PNG.",
    "publicacion.fotoAlt": "Foto de la habitación",
    "publicacion.campoTitulo": "Título",
    "publicacion.campoTituloEjemplo": "Habitación luminosa cerca a UPC",
    "publicacion.distrito": "Distrito",
    "publicacion.precio": "Precio mensual",
    "publicacion.precioAyuda": "Entre S/ 100 y S/ 10 000.",
    "publicacion.minutos": "Minutos al campus",
    "publicacion.minutosAyuda": "Entre 1 y 180.",
    "publicacion.campus": "Campus cercano",
    "publicacion.servicios": "Servicios incluidos",
    "publicacion.descripcion": "Descripción",
    "publicacion.ia": "Escribir con IA",
    "publicacion.descripcionAyuda": "Hasta 400 caracteres. «Escribir con IA» la propone en el asistente con los datos que ya llenaste.",
    "publicacion.dias": "Días para recibir visitas",
    "publicacion.dia.lu": "Lu", "publicacion.dia.ma": "Ma", "publicacion.dia.mi": "Mi", "publicacion.dia.ju": "Ju",
    "publicacion.dia.vi": "Vi", "publicacion.dia.sa": "Sá", "publicacion.dia.do": "Do",
    "publicacion.activa": "Publicación activa",
    "publicacion.activaAyuda": "Si la pausas, los estudiantes dejan de verla. Puedes activarla cuando quieras.",
    "publicacion.cancelar": "Volver a mis publicaciones",
    "publicacion.publicar": "Publicar",
    "publicacion.guardar": "Guardar cambios",
    "publicacion.toastCreada": "Publicaste «{titulo}». Ya aparece en tu panel.",
    "publicacion.toastGuardada": "Guardaste los cambios de «{titulo}».",
    "publicacion.errorEspacio": "No hay espacio para guardar la foto en este navegador. Elige una más pequeña o publica sin foto.",
    "publicacion.preguntaIA": "Escribe una descripción de dos o tres frases para mi habitación, sin inventar datos. Título: {titulo}. Distrito: {distrito}. Precio: S/ {precio} al mes. A {minutos} minutos de {campus}. Servicios: {servicios}. ¿Vivo en la casa?: {vive}. Reglas de convivencia: {reglas}.",
    "publicacion.sinDato": "sin indicar",
    "publicacion.reglasRoomie": "Como vives en la casa, estas reglas se guardan en tu perfil y valen para todas las habitaciones donde vives.",
    "publicacion.reglas": "Reglas de convivencia",
    "publicacion.reglasAyuda": "Con estas reglas RoomFinder calcula qué tan compatible es cada estudiante que pide visita.",
    "publicacion.vives": "¿Vives en la casa?",
    "publicacion.viveSi": "Sí, busco roomie",
    "publicacion.viveNo": "No, solo alquilo",
    "publicacion.otras": "Otras reglas",
    "publicacion.otrasEjemplo": "Ej.: no se fuma, silencio para estudiar desde las 22:00",
    "publicacion.regla.descanso": "Hora de descanso",
    "publicacion.regla.descanso.antes-23": "Antes de las 23:00",
    "publicacion.regla.descanso.23-01": "Entre 23:00 y 01:00",
    "publicacion.regla.descanso.despues-01": "Después de la 01:00",
    "publicacion.regla.visitas": "Visitas",
    "publicacion.regla.visitas.nunca": "Nunca",
    "publicacion.regla.visitas.ocasionales": "Ocasionales",
    "publicacion.regla.visitas.frecuentes": "Frecuentes",
    "publicacion.regla.limpieza": "Limpieza",
    "publicacion.regla.limpieza.diaria": "Diaria",
    "publicacion.regla.limpieza.2-semana": "2 veces por semana",
    "publicacion.regla.limpieza.semanal": "Semanal",
    "publicacion.regla.ruido": "Ruido",
    "publicacion.regla.ruido.bajo": "Bajo",
    "publicacion.regla.ruido.moderado": "Moderado",
    "publicacion.regla.ruido.indiferente": "Indiferente",
    "publicacion.regla.mascotas": "Mascotas",
    "publicacion.regla.mascotas.sin": "Sin mascotas",
    "publicacion.regla.mascotas.acepta": "Se aceptan mascotas",
    "publicacion.regla.mascotas.tiene": "Hay mascotas en casa",
  },
  en_US: {
    "publicacion.tituloCrear": "Create listing",
    "publicacion.tituloEditar": "Edit listing",
    "publicacion.subtitulo": "Students will see this information when they search for a room.",
    "publicacion.noEncontrada": "We couldn't find that listing among yours. You can create a new one.",
    "publicacion.foto": "Choose photo",
    "publicacion.fotoCambiar": "Change photo",
    "publicacion.fotoAyuda": "Optional. If you don't choose one, a sample photo is used.",
    "publicacion.fotoError": "I couldn't open that image. Try a JPG or PNG photo.",
    "publicacion.fotoAlt": "Photo of the room",
    "publicacion.campoTitulo": "Title",
    "publicacion.campoTituloEjemplo": "Bright room near UPC",
    "publicacion.distrito": "District",
    "publicacion.precio": "Monthly price",
    "publicacion.precioAyuda": "Between S/ 100 and S/ 10,000.",
    "publicacion.minutos": "Minutes to campus",
    "publicacion.minutosAyuda": "Between 1 and 180.",
    "publicacion.campus": "Nearby campus",
    "publicacion.servicios": "Included services",
    "publicacion.descripcion": "Description",
    "publicacion.ia": "Write with AI",
    "publicacion.descripcionAyuda": "Up to 400 characters. \"Write with AI\" suggests one in the assistant using the details you already filled in.",
    "publicacion.dias": "Days for visits",
    "publicacion.dia.lu": "Mo", "publicacion.dia.ma": "Tu", "publicacion.dia.mi": "We", "publicacion.dia.ju": "Th",
    "publicacion.dia.vi": "Fr", "publicacion.dia.sa": "Sa", "publicacion.dia.do": "Su",
    "publicacion.activa": "Active listing",
    "publicacion.activaAyuda": "If you pause it, students stop seeing it. You can turn it back on at any time.",
    "publicacion.cancelar": "Back to my listings",
    "publicacion.publicar": "Publish",
    "publicacion.guardar": "Save changes",
    "publicacion.toastCreada": "You published \"{titulo}\". It now appears on your dashboard.",
    "publicacion.toastGuardada": "You saved the changes to \"{titulo}\".",
    "publicacion.errorEspacio": "There's no room to save the photo in this browser. Choose a smaller one or publish without a photo.",
    "publicacion.preguntaIA": "Write a two or three sentence description for my room without making anything up. Title: {titulo}. District: {distrito}. Price: S/ {precio} per month. {minutos} minutes from {campus}. Services: {servicios}. Do I live there?: {vive}. House rules: {reglas}.",
    "publicacion.sinDato": "not given",
    "publicacion.reglasRoomie": "Since you live there, these rules are saved to your profile and apply to every room where you live.",
    "publicacion.reglas": "House rules",
    "publicacion.reglasAyuda": "RoomFinder uses these rules to work out how compatible each student who asks for a visit is.",
    "publicacion.vives": "Do you live there?",
    "publicacion.viveSi": "Yes, looking for a roommate",
    "publicacion.viveNo": "No, I only rent it out",
    "publicacion.otras": "Other rules",
    "publicacion.otrasEjemplo": "E.g. no smoking, quiet for studying from 10 pm",
    "publicacion.regla.descanso": "Bedtime",
    "publicacion.regla.descanso.antes-23": "Before 11 pm",
    "publicacion.regla.descanso.23-01": "11 pm to 1 am",
    "publicacion.regla.descanso.despues-01": "After 1 am",
    "publicacion.regla.visitas": "Guests",
    "publicacion.regla.visitas.nunca": "Never",
    "publicacion.regla.visitas.ocasionales": "Occasional",
    "publicacion.regla.visitas.frecuentes": "Frequent",
    "publicacion.regla.limpieza": "Cleaning",
    "publicacion.regla.limpieza.diaria": "Daily",
    "publicacion.regla.limpieza.2-semana": "Twice a week",
    "publicacion.regla.limpieza.semanal": "Weekly",
    "publicacion.regla.ruido": "Noise",
    "publicacion.regla.ruido.bajo": "Low",
    "publicacion.regla.ruido.moderado": "Moderate",
    "publicacion.regla.ruido.indiferente": "Doesn't matter",
    "publicacion.regla.mascotas": "Pets",
    "publicacion.regla.mascotas.sin": "No pets",
    "publicacion.regla.mascotas.acepta": "Pets allowed",
    "publicacion.regla.mascotas.tiene": "There are pets",
  },
});

const publicacionImagenPorDefecto = "hero-habitacion.jpg";
let publicacionEditando = null; // la habitación que se edita; null al crear
let publicacionFoto = null; // data URL de la foto nueva, si el anfitrión eligió una

// Con ?id= se edita esa habitación, solo si es del anfitrión. Si no viene o no es suya, se crea una nueva
const publicacionBuscar = () => {
  const id = new URLSearchParams(location.search).get("id");
  if (id === null) return { habitacion: null, noEncontrada: false };
  const habitacion = anfitrionMisDatos().habitaciones.find((h) => h.id === Number(id)) ?? null;
  return { habitacion, noEncontrada: !habitacion };
};

// Achica la foto a 960 px en JPEG para que quepa en localStorage (unos 5 MB en total)
const publicacionLeerFoto = async (archivo) => {
  const imagen = await createImageBitmap(archivo);
  const escala = Math.min(1, 960 / Math.max(imagen.width, imagen.height));
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.round(imagen.width * escala);
  lienzo.height = Math.round(imagen.height * escala);
  lienzo.getContext("2d").drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
  return lienzo.toDataURL("image/jpeg", 0.7);
};

const publicacionTextoFoto = (hayFoto) => {
  const texto = document.querySelector("[for='publicacion-foto'] span");
  texto.dataset.i18n = hayFoto ? "publicacion.fotoCambiar" : "publicacion.foto";
  texto.textContent = t(texto.dataset.i18n);
};

const publicacionMostrarFoto = (imagen) => {
  const vista = document.querySelector("#publicacion-foto-vista");
  vista.src = anfitrionSrcImagen(imagen);
  vista.alt = t("publicacion.fotoAlt");
};

// Pone el título, el botón y los campos según se cree o se edite
const publicacionPintar = () => {
  const form = document.querySelector("#publicacion-form");
  const h = publicacionEditando;
  const claveTitulo = h ? "publicacion.tituloEditar" : "publicacion.tituloCrear";
  const titulo = document.querySelector("#publicacion-titulo");
  titulo.dataset.i18n = claveTitulo;
  titulo.textContent = t(claveTitulo);
  document.title = `${t(claveTitulo)} | RoomFinder`;
  const boton = document.querySelector("#publicacion-guardar");
  boton.dataset.i18n = h ? "publicacion.guardar" : "publicacion.publicar";
  boton.textContent = t(boton.dataset.i18n);
  publicacionMostrarFoto(publicacionFoto ?? h?.imagen ?? publicacionImagenPorDefecto);
  publicacionTextoFoto(Boolean(publicacionFoto || h));
  if (!h) return;

  form.elements.titulo.value = h.titulo;
  form.elements.distrito.value = h.distrito;
  form.elements.precio.value = h.precio;
  form.elements.minutos.value = h.minutos;
  form.elements.campus.value = h.campus ?? "";
  form.elements.descripcion.value = h.descripcion ?? "";
  form.elements.disponible.checked = h.disponible;
  const reglas = anfitrionReglasDe(h);
  anfitrionCriterios.forEach((campo) => {
    if (reglas?.[campo]) form.elements[`regla-${campo}`].value = reglas[campo];
  });
  form.elements.vive.value = h.anfitrionVive ? "si" : "no";
  document.querySelector("#publicacion-reglas-roomie").hidden = !h.anfitrionVive;
  form.elements.otras.value = h.otrasReglas ?? "";

  // Un servicio que no está entre los chips (por ejemplo, uno que agregó el asistente) se agrega como chip
  const grupo = document.querySelector("#publicacion-servicios");
  (h.servicios ?? []).forEach((servicio, i) => {
    if ([...form.elements.servicios].some((casilla) => casilla.value === servicio)) return;
    const chip = anfitrionCrear("label", "chip");
    chip.htmlFor = `servicio-extra-${i}`;
    const casilla = anfitrionCrear("input", "chip__input");
    Object.assign(casilla, { id: chip.htmlFor, name: "servicios", type: "checkbox", value: servicio });
    chip.append(casilla, servicio);
    grupo.append(chip);
  });
  [...form.elements.servicios].forEach((casilla) => { casilla.checked = (h.servicios ?? []).includes(casilla.value); });
  [...form.elements.dias].forEach((casilla) => { casilla.checked = (h.dias ?? []).includes(casilla.value); });
};

// Crea o actualiza la habitación en rf_habitaciones. Devuelve la habitación, o null si no se pudo guardar
const publicacionGuardar = (form) => {
  const datos = new FormData(form);
  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales);
  const existente = publicacionEditando
    ? habitaciones.find((h) => h.id === publicacionEditando.id && h.anfitrionId === anfitrionSesion.id)
    : null;
  const habitacion = existente ?? { id: Date.now(), anfitrionId: anfitrionSesion.id };
  const vive = datos.get("vive") === "si";
  const reglas = Object.fromEntries(anfitrionCriterios.map((campo) => [campo, datos.get(`regla-${campo}`)]));

  Object.assign(habitacion, {
    titulo: datos.get("titulo").trim(),
    distrito: datos.get("distrito").trim(),
    precio: Number(datos.get("precio")),
    minutos: Number(datos.get("minutos")),
    campus: datos.get("campus").trim(),
    servicios: datos.getAll("servicios"),
    imagen: publicacionFoto ?? habitacion.imagen ?? publicacionImagenPorDefecto,
    disponible: form.elements.disponible.checked,
    descripcion: datos.get("descripcion").trim(),
    dias: datos.getAll("dias"),
    // Las 5 reglas usan los mismos valores que las preferencias del estudiante (SPEC): así se pueden comparar.
    // Si vive en la casa, las reglas van a su perfil (publicacionGuardarReglasPerfil) y no a la habitación
    reglas: vive ? null : reglas,
    anfitrionVive: vive,
    otrasReglas: datos.get("otras").trim(),
  });
  if (!existente) habitaciones.push(habitacion);

  try {
    guardarDatos("rf_habitaciones", habitaciones);
  } catch {
    return null; // localStorage lleno: la foto es lo más pesado
  }
  if (vive) publicacionGuardarReglasPerfil(reglas);
  return habitacion;
};

// Un roomie tiene una sola forma de convivir: sus reglas son las preferencias de su perfil
const publicacionGuardarReglasPerfil = (reglas) => {
  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  const anfitrion = usuarios.find((u) => u.id === anfitrionSesion.id);
  if (!anfitrion) return;
  anfitrion.preferencias = reglas;
  guardarDatos("rf_usuarios", usuarios);
};

// Al marcar «Sí, busco roomie», las listas muestran las reglas del perfil (si ya las tiene) y aparece el aviso
const publicacionCambiarVive = () => {
  const form = document.querySelector("#publicacion-form");
  const vive = form.elements.vive.value === "si";
  document.querySelector("#publicacion-reglas-roomie").hidden = !vive;
  const delPerfil = anfitrionBuscarUsuario(anfitrionSesion.id)?.preferencias;
  if (vive && delPerfil) {
    anfitrionCriterios.forEach((campo) => {
      if (delPerfil[campo]) form.elements[`regla-${campo}`].value = delPerfil[campo];
    });
  }
};

const publicacionEnviar = (evento) => {
  evento.preventDefault();
  const form = evento.currentTarget;
  // validacion.js (Santiago) marca cada campo y lleva el foco al primero con error
  const valido = typeof validarFormulario === "function" ? validarFormulario(form) : form.reportValidity();
  if (!valido) return;

  const eraNueva = !publicacionEditando;
  const habitacion = publicacionGuardar(form);
  if (!habitacion) {
    anfitrionMostrarToast(t("publicacion.errorEspacio"));
    return;
  }
  publicacionEditando = habitacion;
  publicacionFoto = null;
  // La URL pasa a ?id= para que un segundo clic edite la misma habitación y no cree otra
  history.replaceState(null, "", `?id=${habitacion.id}`);
  publicacionPintar();
  anfitrionMostrarToast(anfitrionTexto(eraNueva ? "publicacion.toastCreada" : "publicacion.toastGuardada", { titulo: habitacion.titulo }));
};

const publicacionElegirFoto = async (campo) => {
  const archivo = campo.files[0];
  if (!archivo) return;
  try {
    publicacionFoto = await publicacionLeerFoto(archivo);
    publicacionMostrarFoto(publicacionFoto);
    publicacionTextoFoto(true);
  } catch {
    anfitrionMostrarToast(t("publicacion.fotoError"));
  }
  campo.value = "";
};

// «Escribir con IA»: el asistente propone la descripción con lo que ya está en el formulario
const publicacionPedirDescripcion = () => {
  const datos = new FormData(document.querySelector("#publicacion-form"));
  const valor = (campo) => String(datos.get(campo) ?? "").trim() || t("publicacion.sinDato");
  const pregunta = anfitrionTexto("publicacion.preguntaIA", {
    titulo: valor("titulo"),
    distrito: valor("distrito"),
    precio: valor("precio"),
    minutos: valor("minutos"),
    campus: valor("campus"),
    servicios: datos.getAll("servicios").join(", ") || t("publicacion.sinDato"),
    vive: t(datos.get("vive") === "si" ? "publicacion.viveSi" : "publicacion.viveNo"),
    reglas: anfitrionCriterios
      .map((campo) => t(`publicacion.regla.${campo}.${datos.get(`regla-${campo}`)}`))
      .concat(String(datos.get("otras") ?? "").trim() || [])
      .join(", "),
  });
  document.dispatchEvent(new CustomEvent("rf:preguntar-asistente", { detail: pregunta }));
};

// ===== Eventos =====
// La guarda por rol la pone auth.js (Santiago). Aquí solo se pinta si hay un anfitrión en sesión.
if (anfitrionSesion?.rol === "anfitrion") {
  anfitrionPintarUsuario();
  anfitrionConectarSalida();
  anfitrionConectarMenuUsuario();

  if (document.querySelector("#publicaciones-lista")) {
    publicacionesPintar();
    document.querySelector("#publicaciones-filtros").addEventListener("change", publicacionesPintar);
    document.querySelector("#publicaciones-lista").addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-disponible-id]");
      if (boton) panelCambiarDisponible(Number(boton.dataset.disponibleId));
    });
    document.addEventListener("rf:datos-cambiados", publicacionesPintar);
    window.addEventListener("storage", publicacionesPintar);
  }

  if (document.querySelector("#panel-publicaciones")) {
    panelPintar();

    document.querySelector("#panel-publicaciones").addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-disponible-id]");
      if (boton) panelCambiarDisponible(Number(boton.dataset.disponibleId));
    });

    // Si el asistente u otra pestaña cambian los datos, se repinta sin recargar
    document.addEventListener("rf:datos-cambiados", panelPintar);
    window.addEventListener("storage", panelPintar);
  }

  if (document.querySelector("#solicitudes-lista")) {
    solicitudesPintar();

    document.querySelector("#solicitudes-filtros").addEventListener("change", solicitudesPintar);
    // Abre el asistente con la pregunta; responde con comparar_solicitudes (compatibilidad calculada en agent.js)
    document.querySelector("#solicitudes-conviene").addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("rf:preguntar-asistente", { detail: t("solicitudes.pregunta") }));
    });
    document.querySelector("#solicitudes-lista").addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-accion]");
      if (boton) solicitudesResponder(boton);
    });
    document.addEventListener("rf:datos-cambiados", solicitudesPintar);
    window.addEventListener("storage", solicitudesPintar);
  }

  if (document.querySelector("#reportes-barras")) {
    reportesPintar();

    document.querySelector("#reportes-preguntar").addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("rf:preguntar-asistente", { detail: t("reportes.pregunta") }));
    });
    document.addEventListener("rf:datos-cambiados", reportesPintar);
    window.addEventListener("storage", reportesPintar);
  }

  if (document.querySelector("#interesados-lista")) {
    interesadosPintar();

    document.querySelector("#interesados-lista").addEventListener("change", (evento) => {
      const id = Number(evento.target.value);
      if (evento.target.checked) interesadosElegidos.add(id);
      else interesadosElegidos.delete(id);
      interesadosPintar();
      document.querySelector(`#candidato-${id}`)?.focus(); // la casilla se volvió a crear
    });
    document.querySelector("#interesados-resumir").addEventListener("click", interesadosResumirConIA);
    document.addEventListener("rf:datos-cambiados", interesadosPintar);
    window.addEventListener("storage", interesadosPintar);
  }

  if (document.querySelector("#publicacion-form")) {
    const { habitacion, noEncontrada } = publicacionBuscar();
    publicacionEditando = habitacion;
    document.querySelector("#publicacion-aviso").hidden = !noEncontrada;
    publicacionPintar();

    document.querySelector("#publicacion-form").addEventListener("submit", publicacionEnviar);
    document.querySelector("#publicacion-foto").addEventListener("change", (evento) => publicacionElegirFoto(evento.target));
    document.querySelector("#publicacion-ia").addEventListener("click", publicacionPedirDescripcion);
    document.querySelectorAll("#publicacion-form [name='vive']").forEach((radio) => radio.addEventListener("change", publicacionCambiarVive));
  }
}
