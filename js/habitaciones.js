// ===== Habitaciones (pantallas 07 a 10) · Jeremy =====
// 07 Explorar · 08 Detalle · 09 Favoritos · 10 Comparar
// Todo sale de localStorage con el contrato del SPEC (rf_habitaciones, rf_favoritos, rf_usuarios, rf_sesion_actual).

agregarTextos({
  es_419: {
    "nav.explorar": "Explorar", "nav.favoritos": "Favoritos", "nav.solicitudes": "Mis solicitudes", "nav.ayuda": "Ayuda",
    "nav.menu": "Menú de navegación", "nav.terminos": "Términos de Servicio",
    "explorar.titulo": "Habitaciones cerca de tu campus",
    "explorar.buscar": "Buscar por distrito o referencia",
    "explorar.filtros": "Filtros",
    "explorar.contador.uno": "UPC Monterrico · {n} habitación disponible",
    "explorar.contador.otros": "UPC Monterrico · {n} habitaciones disponibles",
    "explorar.consejo": "Consejo:",
    "explorar.consejo.texto": "revisa los servicios incluidos antes de solicitar una visita.",
    "explorar.vacio.titulo": "No hay habitaciones con esos filtros",
    "explorar.vacio.texto": "Prueba con otro distrito o quita algún filtro.",
    "explorar.vacio.boton": "Limpiar filtros",
    "tarjeta.disponible": "Disponible ahora", "tarjeta.nodisponible": "No disponible",
    "tarjeta.mes": "/mes", "tarjeta.minutos": "min al campus",
    "tarjeta.fav.quitar": "Quitar de favoritos", "tarjeta.fav.guardar": "Guardar en favoritos",
    "detalle.reglas": "Reglas de convivencia",
    "detalle.guardar": "Guardar en favoritos", "detalle.guardada": "Guardada en favoritos",
    "detalle.solicitar": "Solicitar visita",
    "detalle.compat": "Compatibilidad {n}%",
    "compat.sin": "Sin reglas para comparar",
    "detalle.recordatorio": "Recuerda confirmar las reglas de convivencia durante la visita.",
    "detalle.error.titulo": "No encontramos esa habitación",
    "detalle.error.texto": "Puede que ya no esté publicada. Vuelve a explorar para ver las disponibles.",
    "detalle.error.boton": "Volver a explorar",
    "favoritos.titulo": "Mis favoritos",
    "favoritos.subtitulo": "Tus habitaciones guardadas · marca hasta 3 para comparar",
    "favoritos.comparar": "Comparar ({n})",
    "favoritos.comparar.check": "Comparar", "favoritos.quitar": "Quitar",
    "favoritos.aviso": "Si una habitación guardada deja de estar disponible, te avisaremos aquí.",
    "favoritos.vacio.titulo": "Aún no tienes favoritas",
    "favoritos.vacio.texto": "Toca el corazón de una habitación para guardarla aquí.",
    "favoritos.vacio.boton": "Explorar habitaciones",
    "comparar.titulo": "Comparar habitaciones",
    "comparar.nota": "Tiempos calculados desde UPC Monterrico.",
    "comparar.editar": "Editar selección",
    "comparar.criterio": "Criterio",
    "comparar.precio": "Precio mensual", "comparar.tiempo": "Tiempo al campus", "comparar.distrito": "Distrito",
    "comparar.servicios": "Servicios incluidos", "comparar.visitas": "Visitas", "comparar.disponible": "Disponible desde",
    "comparar.compat": "Compatibilidad", "comparar.ahora": "Ahora", "comparar.noDisponible": "No disponible",
    "comparar.visitar": "Solicitar visita", "comparar.quitar": "Quitar de la comparación",
    "comparar.vacio.titulo": "Elige al menos 2 habitaciones",
    "comparar.vacio.texto": "Marca 2 o 3 de tus favoritas para compararlas.",
    "comparar.vacio.boton": "Ir a mis favoritos",
  },
  en_US: {
    "nav.explorar": "Explore", "nav.favoritos": "Favorites", "nav.solicitudes": "My requests", "nav.ayuda": "Help",
    "nav.menu": "Navigation menu", "nav.terminos": "Terms of Service",
    "explorar.titulo": "Rooms near your campus",
    "explorar.buscar": "Search by district or landmark",
    "explorar.filtros": "Filters",
    "explorar.contador.uno": "UPC Monterrico · {n} room available",
    "explorar.contador.otros": "UPC Monterrico · {n} rooms available",
    "explorar.consejo": "Tip:",
    "explorar.consejo.texto": "check the included services before requesting a visit.",
    "explorar.vacio.titulo": "No rooms match those filters",
    "explorar.vacio.texto": "Try another district or remove a filter.",
    "explorar.vacio.boton": "Clear filters",
    "tarjeta.disponible": "Available now", "tarjeta.nodisponible": "Not available",
    "tarjeta.mes": "/mo", "tarjeta.minutos": "min to campus",
    "tarjeta.fav.quitar": "Remove from favorites", "tarjeta.fav.guardar": "Save to favorites",
    "detalle.reglas": "House rules",
    "detalle.guardar": "Save to favorites", "detalle.guardada": "Saved to favorites",
    "detalle.solicitar": "Request a visit",
    "detalle.compat": "{n}% match",
    "compat.sin": "No rules to compare",
    "detalle.recordatorio": "Remember to confirm the house rules during the visit.",
    "detalle.error.titulo": "We couldn't find that room",
    "detalle.error.texto": "It may no longer be listed. Go back to explore the available ones.",
    "detalle.error.boton": "Back to explore",
    "favoritos.titulo": "My favorites",
    "favoritos.subtitulo": "Your saved rooms · pick up to 3 to compare",
    "favoritos.comparar": "Compare ({n})",
    "favoritos.comparar.check": "Compare", "favoritos.quitar": "Remove",
    "favoritos.aviso": "If a saved room stops being available, we'll let you know here.",
    "favoritos.vacio.titulo": "You have no favorites yet",
    "favoritos.vacio.texto": "Tap the heart on a room to save it here.",
    "favoritos.vacio.boton": "Explore rooms",
    "comparar.titulo": "Compare rooms",
    "comparar.nota": "Times calculated from UPC Monterrico.",
    "comparar.editar": "Edit selection",
    "comparar.criterio": "Criteria",
    "comparar.precio": "Monthly price", "comparar.tiempo": "Time to campus", "comparar.distrito": "District",
    "comparar.servicios": "Included services", "comparar.visitas": "Visitors", "comparar.disponible": "Available from",
    "comparar.compat": "Match", "comparar.ahora": "Now", "comparar.noDisponible": "Not available",
    "comparar.visitar": "Request a visit", "comparar.quitar": "Remove from comparison",
    "comparar.vacio.titulo": "Pick at least 2 rooms",
    "comparar.vacio.texto": "Select 2 or 3 of your favorites to compare them.",
    "comparar.vacio.boton": "Go to my favorites",
  },
});

// ----- Ayudas para crear elementos (solo con textContent, nunca innerHTML) -----
const crearElemento = (etiqueta, clase, texto = "") => {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  elemento.textContent = texto;
  return elemento;
};

const crearIcono = (nombre, tamano = 14) => {
  const icono = document.createElement("img");
  icono.src = `../../img/${nombre}.svg`;
  icono.alt = "";
  icono.width = tamano;
  icono.height = tamano;
  return icono;
};

const conNumero = (clave, n) => t(clave).replace("{n}", n);
const formatearPrecio = (precio) => `S/ ${precio.toLocaleString("en-US")}`;
const pedirElemento = (id) => document.getElementById(id);
// La imagen es el nombre de un archivo en img/ o una data URL (foto subida desde la 16 o desde el asistente).
const rutaFoto = (imagen) => (imagen?.startsWith("data:") ? imagen : `../../img/${imagen}`);

// ----- Sesión y usuario -----
// Mientras auth.js (Santiago) no cree la sesión, se usa a María (id 1) para que todo se pueda probar.
const usuarioActual = () => {
  const sesion = leerDatos("rf_sesion_actual", null);
  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  return usuarios.find((u) => u.id === (sesion ? sesion.id : 1)) ?? usuarios[0];
};

const pintarNombreUsuario = () => {
  const nombre = pedirElemento("nombre-usuario");
  if (nombre) nombre.textContent = usuarioActual().nombre.split(" ")[0];
};

// ----- Favoritos -----
const idsFavoritos = () =>
  leerDatos("rf_favoritos", favoritosIniciales)
    .filter((fav) => fav.usuarioId === usuarioActual().id)
    .map((fav) => fav.habitacionId);

const esFavorita = (habitacionId) => idsFavoritos().includes(habitacionId);

const alternarFavorito = (habitacionId) => {
  const usuarioId = usuarioActual().id;
  const favoritos = leerDatos("rf_favoritos", favoritosIniciales);
  const resto = favoritos.filter((fav) => !(fav.usuarioId === usuarioId && fav.habitacionId === habitacionId));
  if (resto.length === favoritos.length) resto.push({ usuarioId, habitacionId }); // no estaba: se agrega
  guardarDatos("rf_favoritos", resto);
};

const todasLasHabitaciones = () => leerDatos("rf_habitaciones", habitacionesIniciales);
const buscarHabitacion = (id) => todasLasHabitaciones().find((h) => h.id === Number(id));

// ----- Reglas de convivencia y compatibilidad (US05 y US07) -----
// Reglas según el SPEC: si el anfitrión vive en la casa, son las preferencias de su perfil;
// si solo alquila, las de la habitación (rf_habitaciones trae anfitrionVive y reglas).
const reglasDe = (habitacion) => {
  const anfitrion = leerDatos("rf_usuarios", usuariosIniciales).find((u) => u.id === habitacion.anfitrionId);
  return habitacion.anfitrionVive ? anfitrion?.preferencias ?? null : habitacion.reglas ?? null;
};

const ETIQUETAS_REGLA = {
  descanso: { "antes-23": "Descanso antes de 11 p. m.", "23-01": "Descanso de 11 p. m. a 1 a. m.", "despues-01": "Descanso después de 1 a. m." },
  visitas: { nunca: "Sin visitas", ocasionales: "Visitas ocasionales", frecuentes: "Visitas frecuentes" },
  limpieza: { diaria: "Limpieza diaria", "2-semana": "Limpieza 2 veces por semana", semanal: "Limpieza semanal" },
  ruido: { bajo: "Ruido bajo", moderado: "Ruido moderado", indiferente: "Ruido indiferente" },
  mascotas: { tiene: "Hay mascotas", acepta: "Acepta mascotas", sin: "Sin mascotas" },
};

const coincideMascotas = (preferida, regla) => {
  if (preferida === "acepta") return true;
  if (preferida === "sin") return regla === "sin";
  return regla !== "sin"; // "tiene": necesita que se acepten
};

// Porcentaje de las 5 preferencias que coinciden. Devuelve null si falta alguno de los datos.
const calcularCompatibilidad = (preferencias, reglas) => {
  if (!preferencias || !reglas) return null;
  const coincidencias = [
    preferencias.descanso === reglas.descanso,
    preferencias.visitas === reglas.visitas,
    preferencias.limpieza === reglas.limpieza,
    preferencias.ruido === "indiferente" || preferencias.ruido === reglas.ruido,
    coincideMascotas(preferencias.mascotas, reglas.mascotas),
  ].filter(Boolean).length;
  return Math.round((coincidencias / 5) * 100);
};

const compatibilidadDe = (habitacion) =>
  calcularCompatibilidad(usuarioActual().preferencias, reglasDe(habitacion));

// ----- Tarjeta de una habitación (07 y 09) -----
const crearBotonFavorito = (habitacion, alCambiar) => {
  const boton = crearElemento("button", "room-card__fav");
  boton.type = "button";
  const icono = crearIcono("icon-heart", 22);
  boton.append(icono);

  const pintar = () => {
    const activa = esFavorita(habitacion.id);
    boton.setAttribute("aria-pressed", activa);
    boton.setAttribute("aria-label", t(activa ? "tarjeta.fav.quitar" : "tarjeta.fav.guardar"));
    icono.src = `../../img/${activa ? "icon-heart-filled" : "icon-heart"}.svg`;
  };
  boton.addEventListener("click", () => {
    alternarFavorito(habitacion.id);
    pintar();
    if (alCambiar) alCambiar();
  });
  pintar();
  return boton;
};

const crearTarjeta = (habitacion, alCambiarFavorito) => {
  const urlDetalle = `detalle-habitacion.html?id=${habitacion.id}`;
  const tarjeta = crearElemento("article", "room-card");

  const enlaceFoto = crearElemento("a", "room-card__media");
  enlaceFoto.href = urlDetalle;
  const foto = crearElemento("img", "room-card__photo");
  foto.src = rutaFoto(habitacion.imagen);
  foto.alt = habitacion.titulo;
  foto.width = 392;
  foto.height = 150;
  enlaceFoto.append(foto);

  const insignia = crearElemento("span", habitacion.disponible ? "badge badge--success" : "badge");
  if (habitacion.disponible) insignia.append(crearIcono("icon-circle-check-success"));
  insignia.append(t(habitacion.disponible ? "tarjeta.disponible" : "tarjeta.nodisponible"));
  const precio = crearElemento("p", "room-card__price", `${formatearPrecio(habitacion.precio)}${t("tarjeta.mes")}`);
  const arriba = crearElemento("div", "room-card__top");
  arriba.append(insignia, precio);

  const titulo = crearElemento("h2", "room-card__title");
  const enlaceTitulo = crearElemento("a", "", habitacion.titulo);
  enlaceTitulo.href = urlDetalle;
  titulo.append(enlaceTitulo);
  const fila = crearElemento("div", "room-card__row");
  fila.append(titulo, crearBotonFavorito(habitacion, alCambiarFavorito));

  const meta = crearElemento("p", "room-card__meta");
  const minutos = crearElemento("span", "room-card__minutes", `${habitacion.minutos} ${t("tarjeta.minutos")}`);
  meta.append(`${habitacion.distrito} · `, minutos);
  const servicios = crearElemento("p", "room-card__services", habitacion.servicios.join(" · "));

  const cuerpo = crearElemento("div", "room-card__body");
  cuerpo.append(arriba, fila, meta, servicios);
  tarjeta.append(enlaceFoto, cuerpo);
  return tarjeta;
};

// ===== 07 Explorar =====
const PRECIO_MINIMO = 700;
const PRECIO_MAXIMO = 1100;
const MINUTOS_MAXIMOS = 30;

const valoresMarcados = (nombre) =>
  [...document.querySelectorAll(`input[name="${nombre}"]:checked`)].map((campo) => campo.value);

const leerFiltros = () => ({
  texto: pedirElemento("busqueda").value.trim().toLowerCase(),
  distritos: valoresMarcados("distrito"),
  soloPrecioEconomico: valoresMarcados("precio").length > 0,
  soloCercanas: valoresMarcados("tiempo").length > 0,
  soloDisponibles: valoresMarcados("disponible").length > 0,
});

const filtrarHabitaciones = (habitaciones, filtros) =>
  habitaciones.filter((habitacion) => {
    const textoHabitacion = `${habitacion.distrito} ${habitacion.titulo} ${habitacion.campus}`.toLowerCase();
    return (
      textoHabitacion.includes(filtros.texto) &&
      (filtros.distritos.length === 0 || filtros.distritos.includes(habitacion.distrito)) &&
      (!filtros.soloPrecioEconomico || (habitacion.precio >= PRECIO_MINIMO && habitacion.precio <= PRECIO_MAXIMO)) &&
      (!filtros.soloCercanas || habitacion.minutos <= MINUTOS_MAXIMOS) &&
      (!filtros.soloDisponibles || habitacion.disponible)
    );
  });

const pintarExplorar = () => {
  const visibles = filtrarHabitaciones(todasLasHabitaciones(), leerFiltros());
  const lista = pedirElemento("lista-habitaciones");
  lista.replaceChildren(...visibles.map((habitacion) => crearTarjeta(habitacion)));
  lista.hidden = visibles.length === 0;
  pedirElemento("estado-vacio").hidden = visibles.length > 0;
  // El contador solo cuenta las disponibles: una no disponible se muestra, pero no se ofrece
  const disponibles = visibles.filter((habitacion) => habitacion.disponible).length;
  const clave = disponibles === 1 ? "explorar.contador.uno" : "explorar.contador.otros";
  pedirElemento("contador-habitaciones").textContent = conNumero(clave, disponibles);
};

const limpiarFiltros = () => {
  pedirElemento("busqueda").value = "";
  document.querySelectorAll(".search .chip__input").forEach((campo) => (campo.checked = false));
  pintarExplorar();
};

const iniciarExplorar = () => {
  const formulario = pedirElemento("formulario-busqueda");
  formulario.addEventListener("input", pintarExplorar); // buscador: mientras escribe
  formulario.addEventListener("change", pintarExplorar); // chips: al marcar o desmarcar
  formulario.addEventListener("submit", (evento) => evento.preventDefault());
  pedirElemento("limpiar-filtros").addEventListener("click", limpiarFiltros);
  pintarExplorar();
};

// ===== 08 Detalle =====
const pintarDetalle = () => {
  const id = new URLSearchParams(location.search).get("id");
  const habitacion = buscarHabitacion(id);
  pedirElemento("detalle-galeria").hidden = !habitacion;
  pedirElemento("detalle-contenido").hidden = !habitacion;
  pedirElemento("detalle-error").hidden = Boolean(habitacion);
  if (!habitacion) {
    document.title = `${t("detalle.error.titulo")} | RoomFinder`;
    return;
  }

  document.title = `${habitacion.titulo} | RoomFinder`;
  const foto = pedirElemento("detalle-foto");
  foto.src = rutaFoto(habitacion.imagen);
  foto.alt = habitacion.titulo;
  pedirElemento("detalle-precio").textContent = `${formatearPrecio(habitacion.precio)}${t("tarjeta.mes")}`;
  pedirElemento("detalle-disponible").replaceChildren(
    ...(habitacion.disponible ? [crearIcono("icon-circle-check-success")] : []),
    t(habitacion.disponible ? "tarjeta.disponible" : "tarjeta.nodisponible")
  );
  pedirElemento("detalle-titulo").textContent = habitacion.titulo;
  pedirElemento("detalle-ubicacion").textContent =
    `${habitacion.distrito} · ${habitacion.minutos} min a ${habitacion.campus}`;
  pedirElemento("detalle-descripcion").textContent =
    habitacion.descripcion || `Incluye ${habitacion.servicios.join(", ")}.`;

  const reglas = reglasDe(habitacion);
  pedirElemento("detalle-reglas-bloque").hidden = !reglas;
  if (reglas) {
    pedirElemento("detalle-reglas").textContent = Object.keys(reglas)
      .map((clave) => ETIQUETAS_REGLA[clave][reglas[clave]])
      .join(" · ");
  }

  const anfitrion = leerDatos("rf_usuarios", usuariosIniciales).find((u) => u.id === habitacion.anfitrionId);
  const nombreAnfitrion = anfitrion ? anfitrion.nombre.split(" ")[0] : "Anfitrión";
  pedirElemento("anfitrion-nombre").textContent = `${nombreAnfitrion} · ${anfitrion && anfitrion.verificado ? "verificado" : "sin verificar"}`;

  const compatibilidad = compatibilidadDe(habitacion);
  // Si no hay reglas contra qué comparar, se dice en vez de ocultar el dato (SPEC)
  pedirElemento("detalle-compat").textContent =
    compatibilidad === null ? t("compat.sin") : conNumero("detalle.compat", compatibilidad);

  pedirElemento("boton-solicitar").href = `solicitar-visita.html?id=${habitacion.id}`;

  const botonFavorito = pedirElemento("boton-favorito");
  const pintarBotonFavorito = () => {
    const activa = esFavorita(habitacion.id);
    botonFavorito.setAttribute("aria-pressed", activa);
    botonFavorito.textContent = t(activa ? "detalle.guardada" : "detalle.guardar");
  };
  botonFavorito.addEventListener("click", () => {
    alternarFavorito(habitacion.id);
    pintarBotonFavorito();
  });
  pintarBotonFavorito();
};

// ===== 09 Favoritos =====
const MAXIMO_COMPARAR = 3;
let idsParaComparar = null; // null = todavía no se eligió; se preseleccionan las primeras

const habitacionesFavoritas = () => {
  const ids = idsFavoritos();
  return todasLasHabitaciones().filter((habitacion) => ids.includes(habitacion.id));
};

const actualizarBotonComparar = () => {
  const boton = pedirElemento("boton-comparar");
  const cantidad = idsParaComparar.length;
  boton.textContent = conNumero("favoritos.comparar", cantidad);
  const habilitado = cantidad >= 2;
  boton.setAttribute("aria-disabled", !habilitado);
  if (habilitado) boton.href = `comparar.html?ids=${idsParaComparar.join(",")}`;
  else boton.removeAttribute("href");
};

const crearAccionesFavorita = (habitacion) => {
  const acciones = crearElemento("div", "room-card__actions");
  const etiqueta = crearElemento("label", "app-check");
  etiqueta.htmlFor = `comparar-${habitacion.id}`;
  const casilla = crearElemento("input", "app-check__input");
  casilla.type = "checkbox";
  casilla.id = `comparar-${habitacion.id}`;
  casilla.name = "comparar";
  casilla.checked = idsParaComparar.includes(habitacion.id);
  casilla.disabled = !casilla.checked && idsParaComparar.length >= MAXIMO_COMPARAR;
  casilla.addEventListener("change", () => {
    idsParaComparar = casilla.checked
      ? [...idsParaComparar, habitacion.id]
      : idsParaComparar.filter((id) => id !== habitacion.id);
    pintarFavoritos();
  });
  etiqueta.append(casilla, t("favoritos.comparar.check"));

  const quitar = crearElemento("button", "room-card__remove", t("favoritos.quitar"));
  quitar.type = "button";
  quitar.addEventListener("click", () => {
    alternarFavorito(habitacion.id);
    pintarFavoritos();
  });
  acciones.append(etiqueta, quitar);
  return acciones;
};

const pintarFavoritos = () => {
  const favoritas = habitacionesFavoritas();
  const idsFavoritas = favoritas.map((habitacion) => habitacion.id);
  if (idsParaComparar === null) idsParaComparar = idsFavoritas.slice(0, 2);
  idsParaComparar = idsParaComparar.filter((id) => idsFavoritas.includes(id)); // los quitados salen de la selección

  const lista = pedirElemento("lista-favoritos");
  lista.replaceChildren(
    ...favoritas.map((habitacion) => {
      const tarjeta = crearTarjeta(habitacion, pintarFavoritos);
      tarjeta.append(crearAccionesFavorita(habitacion));
      return tarjeta;
    })
  );
  lista.hidden = favoritas.length === 0;
  pedirElemento("favoritos-vacio").hidden = favoritas.length > 0;
  pedirElemento("boton-comparar").hidden = favoritas.length === 0;
  actualizarBotonComparar();
};

// ===== 10 Comparar =====
let idsComparados = [];

const idsDesdeUrl = () => {
  const ids = (new URLSearchParams(location.search).get("ids") ?? "")
    .split(",")
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);
  return ids.length > 0 ? ids : idsFavoritos();
};

const crearEncabezadoHabitacion = (habitacion) => {
  const celda = crearElemento("th", "compare__room");
  celda.scope = "col";
  const foto = crearElemento("img", "compare__photo");
  foto.src = rutaFoto(habitacion.imagen);
  foto.alt = habitacion.titulo;
  foto.width = 486;
  foto.height = 96;

  const quitar = crearElemento("button", "compare__remove");
  quitar.type = "button";
  quitar.setAttribute("aria-label", `${t("comparar.quitar")}: ${habitacion.titulo}`);
  quitar.append(crearIcono("icon-x"));
  quitar.addEventListener("click", () => {
    idsComparados = idsComparados.filter((id) => id !== habitacion.id);
    history.replaceState(null, "", `?ids=${idsComparados.join(",")}`);
    pintarComparar();
  });

  const titulo = crearElemento("div", "compare__heading");
  titulo.append(crearElemento("span", "compare__name", habitacion.titulo), quitar);
  celda.append(foto, titulo);
  return celda;
};

const crearFilaComparar = (claveEtiqueta, valores, destacada = false) => {
  const fila = crearElemento("tr", "compare__row");
  const etiqueta = crearElemento("th", "compare__label", t(claveEtiqueta));
  etiqueta.scope = "row";
  fila.append(etiqueta, ...valores.map((valor) => crearElemento("td", destacada ? "compare__cell compare__cell--strong" : "compare__cell", valor)));
  return fila;
};

const pintarComparar = () => {
  const habitaciones = idsComparados.map(buscarHabitacion).filter(Boolean).slice(0, MAXIMO_COMPARAR);
  const hayTabla = habitaciones.length >= 2;
  pedirElemento("comparar-tabla").hidden = !hayTabla;
  pedirElemento("comparar-vacio").hidden = hayTabla;
  if (!hayTabla) return;

  const etiquetaCriterio = crearElemento("th", "compare__label compare__label--head", t("comparar.criterio"));
  etiquetaCriterio.scope = "col";
  pedirElemento("comparar-cabecera").replaceChildren(etiquetaCriterio, ...habitaciones.map(crearEncabezadoHabitacion));

  const compatibilidades = habitaciones.map(compatibilidadDe);
  pedirElemento("comparar-cuerpo").replaceChildren(
    crearFilaComparar("comparar.precio", habitaciones.map((h) => formatearPrecio(h.precio)), true),
    crearFilaComparar("comparar.tiempo", habitaciones.map((h) => `${h.minutos} min`), true),
    crearFilaComparar("comparar.distrito", habitaciones.map((h) => h.distrito)),
    crearFilaComparar("comparar.servicios", habitaciones.map((h) => h.servicios.join(", "))),
    crearFilaComparar("comparar.visitas", habitaciones.map((h) => {
      const reglas = reglasDe(h);
      return reglas ? ETIQUETAS_REGLA.visitas[reglas.visitas] : "—";
    })),
    crearFilaComparar("comparar.disponible", habitaciones.map((h) => t(h.disponible ? "comparar.ahora" : "comparar.noDisponible"))),
    crearFilaComparar("comparar.compat", compatibilidades.map((c) => (c === null ? t("compat.sin") : `${c} %`)))
  );

  const filaBotones = crearElemento("tr", "");
  filaBotones.append(crearElemento("td", "compare__label"));
  habitaciones.forEach((habitacion) => {
    const enlace = crearElemento("a", "app-button app-button--primary app-button--block", t("comparar.visitar"));
    enlace.href = `solicitar-visita.html?id=${habitacion.id}`;
    enlace.setAttribute("aria-label", `${t("comparar.visitar")}: ${habitacion.titulo}`);
    const celda = crearElemento("td", "compare__cell");
    celda.append(enlace);
    filaBotones.append(celda);
  });
  pedirElemento("comparar-pie").replaceChildren(filaBotones);
};

// ----- Arranque según la pantalla -----
document.addEventListener("DOMContentLoaded", () => {
  const clases = document.body.classList;
  pintarNombreUsuario();
  if (clases.contains("page-explore")) iniciarExplorar();
  if (clases.contains("page-detail")) pintarDetalle();
  if (clases.contains("page-favorites")) pintarFavoritos();
  if (clases.contains("page-compare")) {
    idsComparados = idsDesdeUrl();
    pintarComparar();
  }
});
