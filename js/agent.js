// Asistente de RoomFinder: herramientas que leen y escriben localStorage, bucle del agente con Claude,
// chat y voz. Se monta en <div id="asistente"></div>. Necesita localstorage.js, datos.js e i18n.js antes.
// Todos los nombres llevan el prefijo "asistente" o "herramienta" porque los scripts comparten el ámbito global.

// ===== Textos =====
agregarTextos({
  es_419: {
    "asistente.abrir": "Asistente",
    "asistente.abrirAria": "Abrir el asistente de RoomFinder",
    "asistente.titulo": "Asistente RoomFinder",
    "asistente.subtituloEstudiante": "Te ayuda a encontrar y visitar habitaciones",
    "asistente.subtituloAnfitrion": "Te ayuda a elegir inquilino y ver la demanda",
    "asistente.cerrar": "Cerrar el asistente",
    "asistente.bienvenidaEstudiante": "¡Hola! Dime en qué distrito buscas y cuánto quieres pagar, y te muestro habitaciones.",
    "asistente.bienvenidaAnfitrion": "¡Hola! Puedo publicar una habitación con su foto, resumirte a los interesados o mostrarte la demanda por distrito.",
    "asistente.bienvenidaVisitante": "¡Hola! Puedo mostrarte habitaciones cerca de tu campus. Para pedir una visita, inicia sesión.",
    "asistente.placeholder": "Escribe tu pregunta…",
    "asistente.campo": "Tu mensaje para el asistente",
    "asistente.enviar": "Enviar",
    "asistente.microfono": "Hablar con el asistente",
    "asistente.microfonoActivo": "Escuchando… pulsa para terminar",
    "asistente.escribiendo": "El asistente está escribiendo",
    "asistente.escuchando": "Escuchando…",
    "asistente.errorConexion": "No pude conectar con el asistente. Revisa tu conexión y vuelve a intentarlo; el resto de RoomFinder sigue funcionando.",
    "asistente.errorMicrofono": "Permite el micrófono: haz clic en el candado de la barra de direcciones, elige Micrófono → Permitir y vuelve a pulsar.",
    "asistente.errorNoEscuche": "No te escuché. Pulsa el micrófono y vuelve a intentarlo.",
    "asistente.errorVozServicio": "Este navegador no puede reconocer voz (Chromium y Brave no traen el servicio). Ábrelo en Google Chrome o Edge, o escribe tu pregunta.",
    "asistente.errorSinMicrofono": "No encontré un micrófono. Conecta uno o revisa el sonido de tu computadora.",
    "asistente.rechazo": "No puedo ayudarte con eso. Pregúntame por habitaciones o visitas.",
    "asistente.incompleto": "Me quedé a medias. ¿Puedes repetir la pregunta más corta?",
    "asistente.nueva": "Empezar una conversación nueva",
    "asistente.sonido": "Leer las respuestas en voz alta",
    "asistente.adjuntar": "Adjuntar una foto de la habitación",
    "asistente.fotoLista": "Foto lista para enviar",
    "asistente.quitarFoto": "Quitar la foto",
    "asistente.fotoTexto": "Te envío una foto de la habitación.",
    "asistente.fotoAlt": "Foto que enviaste",
    "asistente.errorFoto": "No pude leer esa imagen. Prueba con una foto JPG o PNG.",
    "asistente.sugerencias": "Sugerencias",
    "asistente.sugerencia.entrevista": "Entrevístame para completar mi perfil",
    "asistente.sugerencia.publicar": "Quiero publicar una habitación",
    "asistente.sugerencia.interesados": "Resume a mis interesados",
    "asistente.sugerencia.buscar": "Busco habitación cerca de mi campus",
    "asistente.sugerencia.visitas": "¿Cómo van mis visitas?",
  },
  en_US: {
    "asistente.abrir": "Assistant",
    "asistente.abrirAria": "Open the RoomFinder assistant",
    "asistente.titulo": "RoomFinder Assistant",
    "asistente.subtituloEstudiante": "Helps you find and visit rooms",
    "asistente.subtituloAnfitrion": "Helps you choose a tenant and see demand",
    "asistente.cerrar": "Close the assistant",
    "asistente.bienvenidaEstudiante": "Hi! Tell me which district you're looking in and your budget, and I'll show you rooms.",
    "asistente.bienvenidaAnfitrion": "Hi! I can list a room with its photo, summarize the people interested or show you demand by district.",
    "asistente.bienvenidaVisitante": "Hi! I can show you rooms near your campus. To request a visit, log in.",
    "asistente.placeholder": "Type your question…",
    "asistente.campo": "Your message to the assistant",
    "asistente.enviar": "Send",
    "asistente.microfono": "Talk to the assistant",
    "asistente.microfonoActivo": "Listening… press to finish",
    "asistente.escribiendo": "The assistant is typing",
    "asistente.escuchando": "Listening…",
    "asistente.errorConexion": "I couldn't reach the assistant. Check your connection and try again; the rest of RoomFinder still works.",
    "asistente.errorMicrofono": "Allow the microphone: click the lock in the address bar, choose Microphone → Allow and press again.",
    "asistente.errorNoEscuche": "I didn't hear you. Press the microphone and try again.",
    "asistente.errorVozServicio": "This browser can't recognize speech (Chromium and Brave don't include the service). Open it in Google Chrome or Edge, or type your question.",
    "asistente.errorSinMicrofono": "I couldn't find a microphone. Plug one in or check your computer's sound settings.",
    "asistente.rechazo": "I can't help with that. Ask me about rooms or visits.",
    "asistente.incompleto": "I got cut off. Could you ask again, more briefly?",
    "asistente.nueva": "Start a new conversation",
    "asistente.sonido": "Read answers aloud",
    "asistente.adjuntar": "Attach a photo of the room",
    "asistente.fotoLista": "Photo ready to send",
    "asistente.quitarFoto": "Remove the photo",
    "asistente.fotoTexto": "Here is a photo of the room.",
    "asistente.fotoAlt": "Photo you sent",
    "asistente.errorFoto": "I couldn't read that image. Try a JPG or PNG photo.",
    "asistente.sugerencias": "Suggestions",
    "asistente.sugerencia.entrevista": "Interview me to complete my profile",
    "asistente.sugerencia.publicar": "I want to list a room",
    "asistente.sugerencia.interesados": "Summarize the people interested in my rooms",
    "asistente.sugerencia.buscar": "I'm looking for a room near my campus",
    "asistente.sugerencia.visitas": "How are my visits going?",
  },
});


// ===== Datos =====
// La clave NO está aquí: la agrega netlify/functions/chat.js en el servidor.
const asistenteUrlApi = "/.netlify/functions/chat";
const asistenteMaximoVueltas = 6;
// Historial: las 3 últimas preguntas van completas; de las 5 anteriores solo va el texto. Así cada
// llamada no manda la conversación entera ni vuelve a mandar las fotos.
const asistenteTurnosCompletos = 3;
const asistenteTurnosResumidos = 5;
const asistenteImagenPorDefecto = "hero-habitacion.jpg";
// Sin sesión se usa el usuario de ejemplo de la sección (Andrea en anfitrión, María en estudiante),
// igual que en anfitrion.js y en las pantallas de Jeremy. En otras páginas el asistente queda sin sesión.
const asistenteUsuarioDemo = location.pathname.includes("/pages/anfitrion/")
  ? { id: 2, nombre: "Andrea Ríos", correo: "andrea.rios@gmail.com", rol: "anfitrion" }
  : location.pathname.includes("/pages/estudiante/")
    ? { id: 1, nombre: "María López Quispe", correo: "maria.lopez@upc.edu.pe", rol: "estudiante" }
    : null;
const asistenteSesion = leerDatos("rf_sesion_actual", null) ?? asistenteUsuarioDemo;
const asistenteEnIngles = idiomaActual() === "en_US";
const asistenteIdiomaVoz = asistenteEnIngles ? "en-US" : "es-PE";

const asistenteEtiquetas = {
  descanso: { "antes-23": "duerme antes de las 23:00", "23-01": "duerme entre 23:00 y 01:00", "despues-01": "duerme después de la 01:00" },
  visitas: { nunca: "no recibe visitas", ocasionales: "visitas ocasionales", frecuentes: "visitas frecuentes" },
  limpieza: { diaria: "limpia a diario", "2-semana": "limpia 2 veces por semana", semanal: "limpia una vez por semana" },
  ruido: { bajo: "prefiere poco ruido", moderado: "tolera ruido moderado", indiferente: "el ruido le es indiferente" },
  mascotas: { tiene: "tiene mascota", acepta: "acepta mascotas", sin: "prefiere sin mascotas" },
};

// reglasDe del SPEC: si el anfitrión vive en la casa (busca roomie), las reglas son las de su perfil;
// si solo alquila, cada habitación trae las suyas
const asistenteReglasDe = (habitacion, anfitrion) =>
  habitacion.anfitrionVive ? anfitrion?.preferencias ?? null : habitacion.reglas ?? null;

// Devuelve { reglas } si las 5 tienen un valor del contrato, { error } si alguna no, o {} si no vinieron
const asistenteValidarReglas = (reglas) => {
  if (!reglas) return {};
  const limpias = Object.fromEntries(Object.keys(asistenteEtiquetas).map((campo) => [campo, reglas[campo]]));
  const invalida = Object.entries(limpias).find(([campo, valor]) => !asistenteEtiquetas[campo][valor]);
  if (invalida) return { error: `Valor no válido para la regla ${invalida[0]}: ${invalida[1]}.` };
  return { reglas: limpias };
};

// Criterio por criterio, igual que calcularCompatibilidad de Jeremy: así el estudiante y el anfitrión ven el mismo porcentaje
const asistenteCoincide = (campo, delEstudiante, regla) => {
  if (campo === "ruido") return delEstudiante === "indiferente" || delEstudiante === regla;
  if (campo === "mascotas") {
    if (delEstudiante === "acepta") return true;
    if (delEstudiante === "sin") return regla === "sin";
    return regla !== "sin"; // "tiene": la casa debe aceptar mascotas
  }
  return delEstudiante === regla;
};

// Las reglas se describen desde la casa; las preferencias, desde el estudiante. Con mascotas importa:
// "sin" en un estudiante es "prefiere sin mascotas", y en una casa es "no se aceptan mascotas"
const asistenteEtiquetasCasa = {
  ...asistenteEtiquetas,
  mascotas: { tiene: "hay mascotas en la casa", acepta: "se aceptan mascotas", sin: "no se aceptan mascotas" },
};

const asistenteCompatibilidad = (preferencias, reglas) => {
  if (!preferencias || !reglas) return null;
  const criterios = Object.keys(asistenteEtiquetas).map((campo) => ({
    criterio: campo,
    estudiante: asistenteEtiquetas[campo][preferencias[campo]] ?? "sin dato",
    regla: asistenteEtiquetasCasa[campo][reglas[campo]] ?? "sin dato",
    coincide: asistenteCoincide(campo, preferencias[campo], reglas[campo]),
  }));
  const porcentaje = Math.round((criterios.filter((c) => c.coincide).length / criterios.length) * 100);
  return { porcentaje, criterios };
};

const asistenteQuienEs = () => {
  if (!asistenteSesion) return "El usuario no ha iniciado sesión: puede buscar habitaciones, pero no pedir visitas.";
  const rol = asistenteSesion.rol === "anfitrion" ? "anfitrión" : asistenteSesion.rol ?? "sin rol";
  return `El usuario es ${asistenteSesion.nombre}, con rol ${rol}.`;
};

// Se arma una sola vez por página: Claude exige que system y tools no cambien entre turnos.
const asistenteInstrucciones = `Eres el asistente de RoomFinder, que ayuda a estudiantes universitarios a encontrar habitación cerca de su campus en Lima y a anfitriones a elegir inquilino.
Solo ayudas con RoomFinder: buscar habitaciones, visitas, perfil y preferencias, publicaciones, interesados y la demanda. Si te piden otra cosa (programar, tareas, noticias, temas generales), no la hagas: dilo en una frase y ofrece lo que sí puedes hacer.
Responde en ${asistenteEnIngles ? "inglés" : "español"}, breve (dos a cuatro frases), en texto plano sin Markdown, listas ni asteriscos: tu respuesta se puede leer en voz alta.
Los precios están en soles (S/). ${asistenteQuienEs()}
Usa buscar_habitaciones para hablar de habitaciones; no inventes habitaciones, precios ni distritos.
Para pedir una visita: confirma la habitación, la fecha y la hora, repítelas al usuario y SOLO cuando diga que sí usa solicitar_visita. Escribe la fecha como AAAA-MM-DD y la hora como HH:MM de 24 horas.
Si el estudiante pregunta por sus visitas, usa ver_mis_solicitudes.
Si un anfitrión pide comparar o resumir a sus interesados, usa resumir_interesados y escribe una o dos frases por persona sobre horario, limpieza, ruido, visitas y mascotas; al final di quién encaja mejor y por qué. No inventes datos que la herramienta no devuelva.
Si un anfitrión pregunta cuál solicitud o qué estudiante le conviene más, usa comparar_solicitudes: recomienda al de mayor compatibilidad, di su porcentaje y explica con los criterios que coinciden y los que no (por ejemplo, duerme antes de las 23:00 como pide la habitación, pero tiene mascota). Si hay empate, dilo y usa el horario y lo que cuenta sobre sí para desempatar.
Si un anfitrión pregunta por la demanda o los reportes, usa ver_reportes. Distingue lo suyo (tus_habitaciones) de lo de toda la plataforma: no digas "tienes" para cifras del mercado.
Si el usuario pide completar su perfil o sus preferencias, entrevístalo como en una conversación: una o dos preguntas por turno, sin formularios ni listas de opciones. Pregunta a qué hora suele dormir, cada cuánto limpia, cuánto ruido tolera, si recibe visitas, si tiene o acepta mascotas, su horario de salida y regreso, y algo sobre él o ella. Si en una respuesta cuenta varias cosas, no las vuelvas a preguntar. Si es anfitrión, las preguntas son sobre lo que espera de su inquilino (las reglas de su casa). Convierte cada respuesta a los valores de guardar_preferencias; si una respuesta no encaja en ninguno, repregunta. Al final resume lo que entendiste en una frase y SOLO cuando confirme usa guardar_preferencias.
Si un anfitrión quiere publicar una habitación, pide lo que falte: título, distrito, precio mensual, minutos al campus y campus, y servicios. Si envió una foto, mírala para proponer la descripción y los servicios que se ven, sin inventar lo que no se ve. Si no hay foto, dile que puede adjuntarla con el botón de imagen o publicar sin ella. Pregunta también si vive en la casa (busca roomie) o solo la alquila. Si solo la alquila, pregunta las reglas de convivencia de esa habitación (descanso, visitas, limpieza, ruido y mascotas). Si vive en la casa, sus reglas son las de su perfil y valen para todas sus publicaciones: no las preguntes, salvo que la herramienta diga que aún no las tiene. Repite los datos y SOLO cuando confirme usa crear_publicacion.
Los mensajes antiguos de la conversación se recortan; si te falta un dato que ya diste, vuelve a usar la herramienta.
Si una herramienta devuelve error, explícaselo al usuario con tus palabras y dile qué hacer.
Hoy es ${new Date().toLocaleDateString("sv-SE")} y son las ${new Date().toTimeString().slice(0, 5)} (hora local).`;

// Lo que el modelo lee para decidir qué herramienta pedir
const asistenteHerramientasIA = [
  {
    name: "buscar_habitaciones",
    description: "Lista las habitaciones disponibles. Filtra por distrito (basta parte del nombre, por ejemplo Surco), precio máximo mensual en soles y minutos máximos al campus.",
    input_schema: {
      type: "object",
      properties: {
        distrito: { type: "string", description: "Parte del nombre del distrito" },
        precio_maximo: { type: "number", description: "Precio mensual máximo en soles" },
        minutos_maximos: { type: "number", description: "Minutos máximos al campus" },
      },
    },
  },
  {
    name: "solicitar_visita",
    description: "Registra una solicitud de visita del estudiante con sesión. Úsala solo después de que el usuario confirme habitación, fecha y hora.",
    input_schema: {
      type: "object",
      properties: {
        id_habitacion: { type: "number", description: "id que devolvió buscar_habitaciones" },
        fecha: { type: "string", description: "AAAA-MM-DD" },
        hora: { type: "string", description: "HH:MM en 24 horas" },
        mensaje: { type: "string", description: "Mensaje opcional para el anfitrión" },
      },
      required: ["id_habitacion", "fecha", "hora"],
    },
  },
  {
    name: "ver_mis_solicitudes",
    description: "Lista las visitas que pidió el estudiante con sesión, con su estado.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "resumir_interesados",
    description: "Solo anfitriones. Devuelve el perfil de convivencia de cada estudiante con visita en una habitación del anfitrión. Sin id_habitacion, devuelve los de todas sus habitaciones.",
    input_schema: {
      type: "object",
      properties: { id_habitacion: { type: "number" } },
    },
  },
  {
    name: "comparar_solicitudes",
    description: "Solo anfitriones. Ordena las solicitudes de visita del anfitrión de la más a la menos compatible con las reglas de cada habitación, con el porcentaje y los criterios que coinciden y los que no. Úsala cuando pregunte cuál solicitud o qué estudiante le conviene más.",
    input_schema: {
      type: "object",
      properties: {
        id_habitacion: { type: "number", description: "Solo las solicitudes de esa habitación. Sin él, todas las del anfitrión." },
        solo_pendientes: { type: "boolean", description: "true (por defecto) para las que faltan responder; false para todas menos las canceladas." },
      },
    },
  },
  {
    name: "ver_reportes",
    description: "Solo anfitriones. Devuelve las solicitudes de las habitaciones del anfitrión (tus_habitaciones) y, aparte, las de toda la plataforma por distrito y por rango de precio (toda_la_plataforma).",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "crear_publicacion",
    description: "Solo anfitriones. Publica una habitación nueva. Si el anfitrión envió una foto en la conversación, se usa como imagen de la publicación. Úsala solo después de que el anfitrión confirme los datos.",
    input_schema: {
      type: "object",
      properties: {
        titulo: { type: "string", description: "Título corto, por ejemplo: Habitación luminosa cerca a UPC" },
        distrito: { type: "string", description: "Distrito de Lima, por ejemplo: Santiago de Surco" },
        precio: { type: "number", description: "Precio mensual en soles" },
        minutos: { type: "number", description: "Minutos al campus" },
        campus: { type: "string", description: "Campus cercano, por ejemplo: UPC Monterrico" },
        servicios: { type: "array", items: { type: "string" }, description: "Por ejemplo: Wi-Fi, Agua, Luz incluida" },
        descripcion: { type: "string", description: "Dos o tres frases sobre la habitación" },
        anfitrion_vive: { type: "boolean", description: "true si el anfitrión vive en la casa y busca roomie; false si solo la alquila" },
        reglas: {
          type: "object",
          description: "Reglas de convivencia. Obligatorias si solo la alquila. Si vive en la casa, solo si su perfil aún no las tiene.",
          properties: {
            descanso: { type: "string", enum: ["antes-23", "23-01", "despues-01"] },
            visitas: { type: "string", enum: ["nunca", "ocasionales", "frecuentes"] },
            limpieza: { type: "string", enum: ["diaria", "2-semana", "semanal"] },
            ruido: { type: "string", enum: ["bajo", "moderado", "indiferente"] },
            mascotas: { type: "string", enum: ["tiene", "acepta", "sin"] },
          },
        },
      },
      required: ["titulo", "distrito", "precio", "minutos", "anfitrion_vive"],
    },
  },
  {
    name: "guardar_preferencias",
    description: "Guarda las preferencias de convivencia del usuario con sesión, obtenidas en la entrevista. Si es anfitrión, son lo que espera de su inquilino. Úsala solo después de que el usuario confirme el resumen.",
    input_schema: {
      type: "object",
      properties: {
        descanso: { type: "string", enum: ["antes-23", "23-01", "despues-01"], description: "A qué hora duerme" },
        visitas: { type: "string", enum: ["nunca", "ocasionales", "frecuentes"] },
        limpieza: { type: "string", enum: ["diaria", "2-semana", "semanal"] },
        ruido: { type: "string", enum: ["bajo", "moderado", "indiferente"], description: "Cuánto ruido tolera" },
        mascotas: { type: "string", enum: ["tiene", "acepta", "sin"] },
        horario: { type: "string", description: "Hora de salida y regreso, por ejemplo 08:00–22:30" },
        sobre_mi: { type: "string", description: "Una o dos frases sobre la persona, en primera persona" },
      },
      required: ["descanso", "visitas", "limpieza", "ruido", "mascotas"],
    },
  },
];


// ===== Herramientas (código real que se ejecuta en el navegador) =====
const asistenteNormalizar = (texto = "") =>
  String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const asistenteFechaValida = (fecha) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const dia = new Date(`${fecha}T00:00:00`);
  return !Number.isNaN(dia.getTime()) && dia.toISOString().slice(0, 10) === fecha;
};

const asistenteHoy = () => {
  const ahora = new Date();
  return new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const asistenteRangoPrecio = (precio) => {
  if (precio < 800) return "Menos de S/ 800";
  if (precio < 1000) return "S/ 800 a 999";
  if (precio < 1200) return "S/ 1000 a 1199";
  return "S/ 1200 o más";
};

// Avisa a la pantalla abierta que cambió una clave, para que repinte su lista sin recargar
const asistenteAvisarCambio = (clave) => {
  document.dispatchEvent(new CustomEvent("rf:datos-cambiados", { detail: { clave } }));
};

const asistenteExigirRol = (rol) => {
  if (!asistenteSesion) return { error: "El usuario no ha iniciado sesión." };
  if (asistenteSesion.rol !== rol) return { error: `Esta acción es solo para usuarios con rol ${rol}.` };
  return null;
};

const herramientaBuscarHabitaciones = ({ distrito = "", precio_maximo, minutos_maximos } = {}) => {
  const precioMaximo = Number(precio_maximo) || Infinity;
  const minutosMaximos = Number(minutos_maximos) || Infinity;
  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales)
    .filter((h) => h.disponible)
    .filter((h) => asistenteNormalizar(h.distrito).includes(asistenteNormalizar(distrito)))
    .filter((h) => h.precio <= precioMaximo && h.minutos <= minutosMaximos)
    .map(({ id, titulo, distrito, precio, minutos, campus, servicios }) => ({ id, titulo, distrito, precio, minutos, campus, servicios }));
  return habitaciones.length ? habitaciones : { mensaje: "No hay habitaciones disponibles con esos filtros." };
};

const herramientaSolicitarVisita = ({ id_habitacion, fecha, hora, mensaje = "" } = {}) => {
  const sinPermiso = asistenteExigirRol("estudiante");
  if (sinPermiso) return sinPermiso;

  const habitacion = leerDatos("rf_habitaciones", habitacionesIniciales).find((h) => h.id === Number(id_habitacion));
  if (!habitacion) return { error: "Esa habitación no existe." };
  if (!habitacion.disponible) return { error: "Esa habitación ya no está disponible." };
  if (!asistenteFechaValida(fecha)) return { error: "Fecha inválida. Usa AAAA-MM-DD." };
  if (fecha < asistenteHoy()) return { error: "La fecha ya pasó. Elige una fecha desde hoy." };
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) return { error: "Hora inválida. Usa HH:MM de 24 horas." };
  // La fecha y la hora juntas, en la hora local: una visita para hoy a una hora que ya pasó no vale
  if (new Date(`${fecha}T${hora}`) <= new Date()) return { error: "Esa hora ya pasó. Elige un horario futuro." };

  const visitas = leerDatos("rf_visitas", visitasIniciales);
  const repetida = visitas.some((v) =>
    v.habitacionId === habitacion.id && v.estudianteId === asistenteSesion.id && ["Pendiente", "Confirmada"].includes(v.estado));
  if (repetida) return { error: "Ya tienes una visita pendiente o confirmada en esta habitación." };

  const visita = { id: Date.now(), habitacionId: habitacion.id, estudianteId: asistenteSesion.id, fecha, hora, mensaje: String(mensaje), estado: "Pendiente" };
  visitas.push(visita);
  guardarDatos("rf_visitas", visitas);
  asistenteAvisarCambio("rf_visitas");
  return { ok: true, habitacion: habitacion.titulo, fecha, hora, estado: visita.estado };
};

const herramientaVerMisSolicitudes = () => {
  const sinPermiso = asistenteExigirRol("estudiante");
  if (sinPermiso) return sinPermiso;

  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales);
  const mias = leerDatos("rf_visitas", visitasIniciales)
    .filter((v) => v.estudianteId === asistenteSesion.id)
    .map((v) => ({
      habitacion: habitaciones.find((h) => h.id === v.habitacionId)?.titulo ?? "Habitación eliminada",
      fecha: v.fecha,
      hora: v.hora,
      estado: v.estado,
    }));
  return mias.length ? mias : { mensaje: "Todavía no has pedido ninguna visita." };
};

const herramientaResumirInteresados = ({ id_habitacion } = {}) => {
  const sinPermiso = asistenteExigirRol("anfitrion");
  if (sinPermiso) return sinPermiso;

  const misHabitaciones = leerDatos("rf_habitaciones", habitacionesIniciales).filter((h) => h.anfitrionId === asistenteSesion.id);
  const elegidas = id_habitacion === undefined ? misHabitaciones : misHabitaciones.filter((h) => h.id === Number(id_habitacion));
  if (!elegidas.length) return { error: "Esa habitación no existe o no es tuya." };

  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  const anfitrion = usuarios.find((u) => u.id === asistenteSesion.id);
  const visitas = leerDatos("rf_visitas", visitasIniciales);

  return elegidas.map((h) => {
    const conVisita = visitas.filter((v) => v.habitacionId === h.id && v.estado !== "Cancelada");
    const interesados = conVisita.map((v) => {
      const u = usuarios.find((usuario) => usuario.id === v.estudianteId);
      if (!u) return null;
      const preferencias = Object.entries(u.preferencias ?? {}).map(([clave, valor]) => asistenteEtiquetas[clave]?.[valor] ?? valor);
      return {
        nombre: u.nombre,
        carrera: u.carrera,
        sobre_mi: u.sobreMi,
        horario: u.horario ?? "sin dato",
        convivencia: preferencias,
        visita: `${v.fecha} ${v.hora} · ${v.estado}`,
        compatibilidad: asistenteCompatibilidad(u.preferencias, asistenteReglasDe(h, anfitrion))?.porcentaje ?? "sin datos",
      };
    }).filter(Boolean);
    return { habitacion: h.titulo, id: h.id, interesados: interesados.length ? interesados : "Nadie ha pedido visita todavía." };
  });
};

// Ordena las solicitudes del anfitrión de la más a la menos compatible. El porcentaje lo calcula el código;
// el modelo solo explica por qué, con los criterios que coinciden y los que no.
const herramientaCompararSolicitudes = ({ id_habitacion, solo_pendientes = true } = {}) => {
  const sinPermiso = asistenteExigirRol("anfitrion");
  if (sinPermiso) return sinPermiso;

  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  const anfitrion = usuarios.find((u) => u.id === asistenteSesion.id);
  const misHabitaciones = leerDatos("rf_habitaciones", habitacionesIniciales)
    .filter((h) => h.anfitrionId === asistenteSesion.id)
    .filter((h) => id_habitacion === undefined || h.id === Number(id_habitacion));
  if (!misHabitaciones.length) return { error: "Esa habitación no existe o no es tuya." };

  const solicitudes = leerDatos("rf_visitas", visitasIniciales)
    .filter((v) => misHabitaciones.some((h) => h.id === v.habitacionId))
    .filter((v) => (solo_pendientes ? v.estado === "Pendiente" : v.estado !== "Cancelada"))
    .map((v) => {
      const h = misHabitaciones.find((habitacion) => habitacion.id === v.habitacionId);
      const u = usuarios.find((usuario) => usuario.id === v.estudianteId);
      const compatibilidad = asistenteCompatibilidad(u?.preferencias, asistenteReglasDe(h, anfitrion));
      return {
        estudiante: u?.nombre ?? "Usuario eliminado",
        carrera: u?.carrera || "sin dato",
        sobre_mi: u?.sobreMi || "sin dato",
        horario: u?.horario ?? "sin dato",
        habitacion: h.titulo,
        visita: `${v.fecha} ${v.hora} · ${v.estado}`,
        compatibilidad: compatibilidad ? `${compatibilidad.porcentaje} %` : "sin datos suficientes",
        porcentaje: compatibilidad?.porcentaje ?? -1,
        criterios: compatibilidad?.criterios ?? [],
      };
    })
    .sort((a, b) => b.porcentaje - a.porcentaje);

  if (!solicitudes.length) return { mensaje: solo_pendientes ? "No tienes solicitudes pendientes." : "No tienes solicitudes." };
  return {
    como_se_calcula: "Porcentaje de los 5 criterios (descanso, visitas, limpieza, ruido y mascotas) en que el estudiante encaja con las reglas de la habitación. Ruido: coincide si es igual o si al estudiante le es indiferente. Mascotas: un estudiante que acepta mascotas encaja con cualquier casa; uno que prefiere sin mascotas solo con una casa sin mascotas; uno que tiene mascota solo con una casa que las acepta. Confía en el campo coincide.",
    solicitudes,
  };
};

const herramientaVerReportes = () => {
  const sinPermiso = asistenteExigirRol("anfitrion");
  if (sinPermiso) return sinPermiso;

  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales);
  const visitas = leerDatos("rf_visitas", visitasIniciales).filter((v) => v.estado !== "Cancelada");
  const porDistrito = {};
  const porRango = {};

  visitas.forEach((v) => {
    const h = habitaciones.find((habitacion) => habitacion.id === v.habitacionId);
    if (!h) return;
    porDistrito[h.distrito] = (porDistrito[h.distrito] ?? 0) + 1;
    const rango = asistenteRangoPrecio(h.precio);
    porRango[rango] = (porRango[rango] ?? 0) + 1;
  });

  const misHabitaciones = habitaciones
    .filter((h) => h.anfitrionId === asistenteSesion.id)
    .map((h) => ({ habitacion: h.titulo, distrito: h.distrito, precio: h.precio, solicitudes: visitas.filter((v) => v.habitacionId === h.id).length }));

  // Se separa lo del anfitrión de lo de toda la plataforma: antes el modelo decía "tienes 5" cuando eran del mercado
  return {
    tus_habitaciones: { solicitudes: misHabitaciones.reduce((suma, h) => suma + h.solicitudes, 0), por_habitacion: misHabitaciones },
    toda_la_plataforma: { solicitudes: visitas.length, por_distrito: porDistrito, por_rango_de_precio: porRango },
  };
};

// La foto que el anfitrión envió en esta conversación. La guarda el chat; crear_publicacion la usa
let asistenteFotoPublicacion = null;

const asistenteTexto = (valor, maximo) => String(valor ?? "").trim().slice(0, maximo);

const herramientaCrearPublicacion = ({ titulo, distrito, precio, minutos, campus = "", servicios = [], descripcion = "", anfitrion_vive = false, reglas } = {}) => {
  const sinPermiso = asistenteExigirRol("anfitrion");
  if (sinPermiso) return sinPermiso;

  const tituloLimpio = asistenteTexto(titulo, 80);
  const distritoLimpio = asistenteTexto(distrito, 40);
  const precioNumero = Math.round(Number(precio));
  const minutosNumero = Math.round(Number(minutos));
  if (tituloLimpio.length < 5) return { error: "El título debe tener al menos 5 caracteres." };
  if (distritoLimpio.length < 3) return { error: "Falta el distrito." };
  if (!(precioNumero >= 100 && precioNumero <= 10000)) return { error: "El precio debe estar entre S/ 100 y S/ 10 000 al mes." };
  if (!(minutosNumero >= 1 && minutosNumero <= 180)) return { error: "Los minutos al campus deben estar entre 1 y 180." };

  const vive = anfitrion_vive === true;
  const validadas = asistenteValidarReglas(reglas);
  if (validadas.error) return { error: validadas.error };
  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  const anfitrion = usuarios.find((u) => u.id === asistenteSesion.id);
  if (vive && !validadas.reglas && !anfitrion?.preferencias) {
    return { error: "Vives en la casa, pero tu perfil aún no tiene reglas de convivencia. Pregúntaselas y vuelve a publicar con ellas." };
  }
  if (!vive && !validadas.reglas) return { error: "Faltan las reglas de convivencia de esta habitación." };

  const habitaciones = leerDatos("rf_habitaciones", habitacionesIniciales);
  const habitacion = {
    id: Date.now(),
    anfitrionId: asistenteSesion.id,
    titulo: tituloLimpio,
    distrito: distritoLimpio,
    precio: precioNumero,
    minutos: minutosNumero,
    campus: asistenteTexto(campus, 60),
    servicios: (Array.isArray(servicios) ? servicios : []).map((x) => asistenteTexto(x, 30)).filter(Boolean).slice(0, 8),
    imagen: asistenteFotoPublicacion ?? asistenteImagenPorDefecto,
    disponible: true,
    descripcion: asistenteTexto(descripcion, 400),
    anfitrionVive: vive,
    reglas: vive ? null : validadas.reglas,
  };
  habitaciones.push(habitacion);
  try {
    guardarDatos("rf_habitaciones", habitaciones);
  } catch {
    return { error: "No hay espacio para guardar la foto en este navegador. Publica sin foto o con una más pequeña." };
  }
  // Un roomie tiene una sola forma de convivir: si dio reglas nuevas, van a su perfil
  if (vive && validadas.reglas && anfitrion) {
    anfitrion.preferencias = validadas.reglas;
    guardarDatos("rf_usuarios", usuarios);
    asistenteAvisarCambio("rf_usuarios");
  }
  const conFoto = Boolean(asistenteFotoPublicacion);
  asistenteFotoPublicacion = null; // una foto, una publicación
  asistenteAvisarCambio("rf_habitaciones");
  return { ok: true, id: habitacion.id, titulo: habitacion.titulo, con_foto: conFoto };
};

const herramientaGuardarPreferencias = ({ descanso, visitas, limpieza, ruido, mascotas, horario, sobre_mi } = {}) => {
  if (!asistenteSesion) return { error: "El usuario no ha iniciado sesión." };

  const preferencias = { descanso, visitas, limpieza, ruido, mascotas };
  const invalida = Object.entries(preferencias).find(([campo, valor]) => !asistenteEtiquetas[campo][valor]);
  if (invalida) return { error: `Valor no válido para ${invalida[0]}: ${invalida[1]}.` };
  if (horario && !/^\d{2}:\d{2}\s*[–-]\s*\d{2}:\d{2}$/.test(horario)) return { error: "El horario debe ser HH:MM–HH:MM." };

  const usuarios = leerDatos("rf_usuarios", usuariosIniciales);
  const usuario = usuarios.find((u) => u.id === asistenteSesion.id);
  if (!usuario) return { error: "No encontré tu cuenta." };

  usuario.preferencias = preferencias;
  if (horario) usuario.horario = horario.replace(/\s*[–-]\s*/, "–");
  if (sobre_mi) usuario.sobreMi = asistenteTexto(sobre_mi, 300);
  guardarDatos("rf_usuarios", usuarios);
  asistenteAvisarCambio("rf_usuarios");
  return { ok: true, guardado: Object.entries(preferencias).map(([campo, valor]) => asistenteEtiquetas[campo][valor]) };
};

// El nombre tiene que ser idéntico al de asistenteHerramientasIA
const asistenteHerramientas = {
  buscar_habitaciones: herramientaBuscarHabitaciones,
  solicitar_visita: herramientaSolicitarVisita,
  ver_mis_solicitudes: herramientaVerMisSolicitudes,
  resumir_interesados: herramientaResumirInteresados,
  comparar_solicitudes: herramientaCompararSolicitudes,
  ver_reportes: herramientaVerReportes,
  crear_publicacion: herramientaCrearPublicacion,
  guardar_preferencias: herramientaGuardarPreferencias,
};


// ===== Bucle del agente =====
// El historial va en memoria: se pierde al cambiar de página
const asistenteHistorial = [];

const asistenteLlamarIA = async () => {
  const respuesta = await fetch(asistenteUrlApi, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system: asistenteInstrucciones, messages: asistenteHistorial, tools: asistenteHerramientasIA }),
  });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}: ${await respuesta.text()}`); // fetch no falla solo con un 500
  return respuesta.json();
};

const asistenteEjecutar = (bloque) => {
  const herramienta = asistenteHerramientas[bloque.name];
  let resultado;
  try {
    resultado = herramienta ? herramienta(bloque.input) : { error: `No existe la herramienta ${bloque.name}.` };
  } catch (error) {
    console.error(`Error en la herramienta ${bloque.name}:`, error);
    resultado = { error: "La herramienta falló. Intenta de nuevo." };
  }
  return { type: "tool_result", tool_use_id: bloque.id, content: JSON.stringify(resultado), is_error: Boolean(resultado?.error) };
};

const asistenteTextoDe = (contenido) => {
  if (typeof contenido === "string") return contenido;
  return contenido
    .map((b) => (b.type === "text" ? b.text : b.type === "image" ? "[Foto adjunta]" : ""))
    .filter(Boolean)
    .join(" ");
};

// Un turno empieza en cada pregunta del usuario (un mensaje user que no trae resultados de herramientas)
const asistenteSepararTurnos = () => {
  const turnos = [];
  asistenteHistorial.forEach((mensaje) => {
    const traeResultados = Array.isArray(mensaje.content) && mensaje.content.some((b) => b.type === "tool_result");
    if (mensaje.role === "user" && !traeResultados) turnos.push([]);
    turnos.at(-1)?.push(mensaje);
  });
  return turnos;
};

// Se llama antes de cada pregunta nueva, cuando todos los turnos anteriores ya terminaron:
// - los turnos viejos quedan como pregunta y respuesta en texto (sin herramientas)
// - de los recientes se quitan el razonamiento y las fotos (la foto solo viaja en su propio turno)
const asistenteRecortarHistorial = () => {
  const turnos = asistenteSepararTurnos();
  const recientes = turnos.slice(-asistenteTurnosCompletos);
  const viejos = turnos.slice(0, -asistenteTurnosCompletos).slice(-asistenteTurnosResumidos);

  const resumidos = viejos.flatMap((turno) => [
    { role: "user", content: asistenteTextoDe(turno[0].content) },
    { role: "assistant", content: asistenteTextoDe(turno.at(-1).content) || "…" },
  ]);
  const limpios = recientes.flat().map((mensaje) => {
    if (!Array.isArray(mensaje.content)) return mensaje;
    const contenido = mensaje.content
      .filter((b) => b.type !== "thinking" && b.type !== "redacted_thinking")
      .map((b) => (b.type === "image" ? { type: "text", text: "[Foto adjunta]" } : b));
    return { role: mensaje.role, content: contenido.length ? contenido : "…" };
  });
  asistenteHistorial.splice(0, asistenteHistorial.length, ...resumidos, ...limpios);
};

// Mientras Claude pida herramientas, se ejecutan y se le devuelven todos los resultados en un solo mensaje.
// foto: { base64, tipo } si el anfitrión adjuntó una imagen; va en el mismo mensaje que la pregunta.
const asistentePedirRespuesta = async (pregunta, foto = null) => {
  asistenteRecortarHistorial();
  const largoAntes = asistenteHistorial.length;
  const contenido = foto
    ? [{ type: "image", source: { type: "base64", media_type: foto.tipo, data: foto.base64 } }, { type: "text", text: pregunta }]
    : pregunta;
  asistenteHistorial.push({ role: "user", content: contenido });

  try {
    let respuesta = await asistenteLlamarIA();
    let vueltas = 0;

    while (respuesta.stop_reason === "tool_use" && vueltas < asistenteMaximoVueltas) {
      asistenteHistorial.push({ role: "assistant", content: respuesta.content }); // completo: puede traer bloques de razonamiento
      const resultados = respuesta.content.filter((b) => b.type === "tool_use").map(asistenteEjecutar);
      asistenteHistorial.push({ role: "user", content: resultados });
      respuesta = await asistenteLlamarIA();
      vueltas += 1;
    }

    if (respuesta.stop_reason === "tool_use") throw new Error("El agente superó el máximo de vueltas.");
    asistenteHistorial.push({ role: "assistant", content: respuesta.content });

    if (respuesta.stop_reason === "refusal") return t("asistente.rechazo");
    const texto = respuesta.content.filter((b) => b.type === "text").map((b) => b.text).join(" ").trim();
    if (!texto && respuesta.stop_reason === "max_tokens") return t("asistente.incompleto");
    return texto || t("asistente.incompleto");
  } catch (error) {
    // Se deshace el turno fallido para que el historial no quede con una herramienta sin respuesta
    asistenteHistorial.length = largoAntes;
    throw error;
  }
};


// ===== Chat =====
const asistenteCrear = (etiqueta, atributos = {}) => {
  const elemento = document.createElement(etiqueta);
  Object.entries(atributos).forEach(([nombre, valor]) => elemento.setAttribute(nombre, valor));
  return elemento;
};

const asistenteClaveSubtitulo = asistenteSesion?.rol === "anfitrion" ? "asistente.subtituloAnfitrion" : "asistente.subtituloEstudiante";
const asistenteClaveBienvenida = !asistenteSesion
  ? "asistente.bienvenidaVisitante"
  : asistenteSesion.rol === "anfitrion" ? "asistente.bienvenidaAnfitrion" : "asistente.bienvenidaEstudiante";

const asistenteMontar = (contenedor) => {
  const boton = asistenteCrear("button", {
    type: "button", class: "asistente__abrir", id: "asistente-abrir",
    "aria-expanded": "false", "aria-controls": "asistente-ventana", "data-i18n-aria": "asistente.abrirAria",
  });
  const textoBoton = asistenteCrear("span", { "data-i18n": "asistente.abrir" });
  boton.append(asistenteCrear("span", { class: "asistente__avatar", "aria-hidden": "true" }), textoBoton);

  const ventana = asistenteCrear("section", {
    class: "asistente__ventana", id: "asistente-ventana", "aria-labelledby": "asistente-titulo",
  });
  ventana.hidden = true;

  const cabecera = asistenteCrear("header", { class: "asistente__cabecera" });
  const identidad = asistenteCrear("div", { class: "asistente__identidad" });
  const titulo = asistenteCrear("h2", { class: "asistente__titulo", id: "asistente-titulo", "data-i18n": "asistente.titulo" });
  const subtitulo = asistenteCrear("p", { class: "asistente__subtitulo", "data-i18n": asistenteClaveSubtitulo });
  identidad.append(titulo, subtitulo);
  const sonido = asistenteCrear("button", { type: "button", class: "asistente__sonido", "aria-pressed": "true", "data-i18n-aria": "asistente.sonido" });
  const nueva = asistenteCrear("button", { type: "button", class: "asistente__nueva", "data-i18n-aria": "asistente.nueva" });
  const cerrar = asistenteCrear("button", { type: "button", class: "asistente__cerrar", "data-i18n-aria": "asistente.cerrar" });
  cabecera.append(asistenteCrear("span", { class: "asistente__avatar", "aria-hidden": "true" }), identidad, sonido, nueva, cerrar);

  const lista = asistenteCrear("div", { class: "asistente__mensajes", id: "asistente-mensajes", role: "log", "aria-live": "polite" });

  // Vista previa de la foto que todavía no se envió
  const foto = asistenteCrear("div", { class: "asistente__foto" });
  foto.hidden = true;
  const fotoMiniatura = asistenteCrear("img", { class: "asistente__foto-miniatura", alt: "" });
  const fotoTexto = asistenteCrear("span", { "data-i18n": "asistente.fotoLista" });
  const fotoQuitar = asistenteCrear("button", { type: "button", class: "asistente__foto-quitar", "data-i18n-aria": "asistente.quitarFoto" });
  foto.append(fotoMiniatura, fotoTexto, fotoQuitar);

  const estadoVoz = asistenteCrear("p", { class: "asistente__estado-voz", "aria-live": "polite", "data-i18n": "asistente.escuchando" });
  estadoVoz.hidden = true;

  // data-validacion-lista: validacion.js (landing, perfil, 16) no debe pintar "Completa este campo." en el chat
  const formulario = asistenteCrear("form", { class: "asistente__formulario", id: "asistente-formulario", novalidate: "", "data-validacion-lista": "true" });
  const etiquetaCampo = asistenteCrear("label", { for: "asistente-campo", class: "asistente__oculto", "data-i18n": "asistente.campo" });
  const campo = asistenteCrear("input", {
    type: "text", id: "asistente-campo", class: "asistente__campo", autocomplete: "off", required: "",
    maxlength: "500", "data-i18n-placeholder": "asistente.placeholder",
  });
  const microfono = asistenteCrear("button", {
    type: "button", class: "asistente__microfono", id: "asistente-microfono", "aria-pressed": "false", "data-i18n-aria": "asistente.microfono",
  });
  // La foto solo sirve para publicar, así que el botón solo lo ve un anfitrión
  const adjuntar = asistenteCrear("button", { type: "button", class: "asistente__adjuntar", "data-i18n-aria": "asistente.adjuntar" });
  const archivo = asistenteCrear("input", { type: "file", accept: "image/*", class: "asistente__oculto", tabindex: "-1", "aria-hidden": "true" });
  adjuntar.hidden = asistenteSesion?.rol !== "anfitrion";
  const enviar = asistenteCrear("button", { type: "submit", class: "asistente__enviar", "data-i18n": "asistente.enviar" });
  formulario.append(etiquetaCampo, archivo, adjuntar, campo, microfono, enviar);

  ventana.append(cabecera, lista, estadoVoz, foto, formulario);
  contenedor.append(boton, ventana);

  const ui = { boton, ventana, sonido, nueva, cerrar, lista, estadoVoz, foto, fotoMiniatura, fotoQuitar, formulario, archivo, adjuntar, campo, microfono, enviar };
  asistentePintarInicio(ui);
  return ui;
};

const asistenteSugerencias = !asistenteSesion
  ? ["asistente.sugerencia.buscar"]
  : asistenteSesion.rol === "anfitrion"
    ? ["asistente.sugerencia.publicar", "asistente.sugerencia.interesados", "asistente.sugerencia.entrevista"]
    : ["asistente.sugerencia.buscar", "asistente.sugerencia.entrevista", "asistente.sugerencia.visitas"];

// Bienvenida y sugerencias. Se vuelve a pintar con "Empezar una conversación nueva"
const asistentePintarInicio = (ui) => {
  const bienvenida = asistenteCrear("p", { class: "asistente__mensaje asistente__mensaje--bot" });
  bienvenida.textContent = t(asistenteClaveBienvenida);
  const sugerencias = asistenteCrear("div", { class: "asistente__sugerencias", role: "group", "aria-label": t("asistente.sugerencias") });
  asistenteSugerencias.forEach((clave) => {
    const sugerencia = asistenteCrear("button", { type: "button", class: "asistente__sugerencia" });
    sugerencia.textContent = t(clave);
    sugerencias.append(sugerencia);
  });
  ui.lista.replaceChildren(bienvenida, sugerencias);
};

const asistenteAgregarMensaje = (ui, texto, autor) => {
  const burbuja = asistenteCrear("p", { class: `asistente__mensaje asistente__mensaje--${autor}` });
  burbuja.textContent = texto; // textContent: el texto del modelo nunca se interpreta como HTML
  ui.lista.append(burbuja);
  ui.lista.scrollTop = ui.lista.scrollHeight;
  return burbuja;
};

const asistenteMostrarEscribiendo = (ui) => {
  const indicador = asistenteCrear("p", { class: "asistente__mensaje asistente__mensaje--bot asistente__escribiendo", "aria-label": t("asistente.escribiendo") });
  indicador.append(asistenteCrear("span"), asistenteCrear("span"), asistenteCrear("span"));
  ui.lista.append(indicador);
  ui.lista.scrollTop = ui.lista.scrollHeight;
  return indicador;
};

const asistenteAbrirOCerrar = (ui, abrir = ui.ventana.hidden) => {
  ui.ventana.hidden = !abrir;
  ui.boton.setAttribute("aria-expanded", String(abrir));
  if (abrir) ui.campo.focus();
  else {
    asistenteModoVoz = false;
    asistenteReconocedor?.abort();
    window.speechSynthesis?.cancel();
    ui.boton.focus();
  }
};

// ===== Foto =====
// La foto que el anfitrión eligió y todavía no envió
let asistenteFotoPorEnviar = null;

// Se achica a 960 px en JPEG: pesa poco para la API y cabe en localStorage
const asistenteLeerFoto = async (archivo) => {
  const imagen = await createImageBitmap(archivo);
  const escala = Math.min(1, 960 / Math.max(imagen.width, imagen.height));
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.round(imagen.width * escala);
  lienzo.height = Math.round(imagen.height * escala);
  lienzo.getContext("2d").drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
  const dataUrl = lienzo.toDataURL("image/jpeg", 0.7);
  return { dataUrl, base64: dataUrl.split(",")[1], tipo: "image/jpeg" };
};

const asistenteMostrarFoto = (ui, foto) => {
  asistenteFotoPorEnviar = foto;
  ui.foto.hidden = !foto;
  ui.fotoMiniatura.src = foto?.dataUrl ?? "";
  ui.archivo.value = ""; // para poder elegir la misma foto otra vez
};

const asistenteElegirFoto = async (ui) => {
  const archivo = ui.archivo.files[0];
  if (!archivo) return;
  try {
    asistenteMostrarFoto(ui, await asistenteLeerFoto(archivo));
    ui.campo.focus();
  } catch (error) {
    asistenteMostrarFoto(ui, null);
    asistenteAgregarMensaje(ui, t("asistente.errorFoto"), "error");
    console.error("Error al leer la foto:", error);
  }
};

const asistenteAgregarFotoEnviada = (ui, dataUrl) => {
  const miniatura = asistenteCrear("img", { class: "asistente__mensaje asistente__mensaje--usuario asistente__mensaje-foto", alt: t("asistente.fotoAlt") });
  miniatura.src = dataUrl;
  ui.lista.append(miniatura);
};

const asistenteNuevaConversacion = (ui) => {
  asistenteHistorial.length = 0;
  asistenteFotoPublicacion = null;
  asistenteModoVoz = false;
  asistenteReconocedor?.abort();
  window.speechSynthesis?.cancel();
  asistenteMostrarFoto(ui, null);
  asistentePintarInicio(ui);
  ui.campo.focus();
};

const asistenteEnviarPregunta = async (ui, pregunta, porVoz = false) => {
  const foto = asistenteFotoPorEnviar;
  const texto = pregunta.trim() || (foto ? t("asistente.fotoTexto") : "");
  if (!texto || ui.enviar.disabled) return;
  if (!porVoz) asistenteModoVoz = false; // si escribe, se deja de escuchar solo

  ui.lista.querySelector(".asistente__sugerencias")?.remove();
  if (foto) {
    asistenteAgregarFotoEnviada(ui, foto.dataUrl);
    asistenteMostrarFoto(ui, null);
    asistenteFotoPublicacion = foto.dataUrl; // crear_publicacion la usará si el anfitrión confirma
  }
  asistenteAgregarMensaje(ui, texto, "usuario");
  const indicador = asistenteMostrarEscribiendo(ui);
  ui.enviar.disabled = true;

  try {
    const respuesta = await asistentePedirRespuesta(texto, foto);
    indicador.remove();
    asistenteAgregarMensaje(ui, respuesta, "bot");
    // Con el altavoz apagado no habla ni vuelve a escuchar solo: el usuario pulsa el micrófono cuando quiera
    if (porVoz && asistenteVozActiva) asistenteHablar(respuesta, () => asistenteModoVoz && asistenteEscuchar(ui));
  } catch (error) {
    indicador.remove();
    asistenteAgregarMensaje(ui, t("asistente.errorConexion"), "error");
    console.error("Error al llamar a Claude:", error);
  } finally {
    ui.enviar.disabled = false;
  }
};


// ===== Voz =====
const AsistenteReconocimiento = window.SpeechRecognition || window.webkitSpeechRecognition;
let asistenteReconocedor = null;
// Modo conversación: si la pregunta fue por voz, al terminar de hablar vuelve a escuchar.
// Se apaga si el usuario pulsa el micrófono mientras escucha, si no dice nada, si escribe o si cierra el chat.
let asistenteModoVoz = false;
// El botón del altavoz en la cabecera: si está apagado, el asistente responde solo por escrito
let asistenteVozActiva = true;
const asistenteVelocidadVoz = 1.25; // 1 es la velocidad normal; a 1 se sentía lenta

const asistenteCambiarSonido = (ui) => {
  asistenteVozActiva = !asistenteVozActiva;
  ui.sonido.setAttribute("aria-pressed", String(asistenteVozActiva));
  if (!asistenteVozActiva) window.speechSynthesis?.cancel(); // se calla en el momento
};

const asistenteElegirVoz = () => {
  const voces = window.speechSynthesis?.getVoices() ?? [];
  if (asistenteEnIngles) return voces.find((v) => v.lang.replace("_", "-") === "en-US") ?? voces.find((v) => v.lang.startsWith("en"));
  // Primero acento peruano (Camila en Edge), luego latinoamericano (las voces de Google en Chrome y Android
  // son es-US) y al final cualquier español. Cada navegador trae voces distintas.
  const idioma = (v) => v.lang.replace("_", "-");
  return voces.find((v) => idioma(v) === "es-PE")
    ?? voces.find((v) => ["es-US", "es-419", "es-MX"].includes(idioma(v)))
    ?? voces.find((v) => v.lang.startsWith("es"));
};

const asistenteHablar = (texto, alTerminar) => {
  if (!window.speechSynthesis) return;
  // "S/ 980" se leía "S 980": se cambia por "980 soles" solo para la voz; el texto del chat no cambia
  const paraLeer = texto.replace(/S\/\s?(\d[\d.,\s]*\d|\d)/g, (_, monto) => `${monto.trim()} soles`);
  const frase = new SpeechSynthesisUtterance(paraLeer);
  if (alTerminar) frase.addEventListener("end", alTerminar);
  const voz = asistenteElegirVoz();
  if (voz) frase.voice = voz;
  frase.lang = voz?.lang ?? asistenteIdiomaVoz;
  frase.rate = asistenteVelocidadVoz;
  speechSynthesis.cancel();
  speechSynthesis.speak(frase);
};

const asistenteMarcarMicrofono = (ui, activo) => {
  ui.microfono.classList.toggle("asistente__microfono--activo", activo);
  ui.microfono.setAttribute("aria-pressed", String(activo));
  ui.microfono.setAttribute("aria-label", t(activo ? "asistente.microfonoActivo" : "asistente.microfono"));
  ui.estadoVoz.hidden = !activo;
};

// Un clic empieza a escuchar; al hacer una pausa (o con un segundo clic) se envía lo dicho
const asistenteEscuchar = (ui) => {
  if (asistenteReconocedor) {
    asistenteModoVoz = false;
    asistenteReconocedor.stop();
    return;
  }
  if (ui.ventana.hidden) return;
  asistenteModoVoz = true;
  window.speechSynthesis?.cancel(); // para que el asistente no se escuche a sí mismo

  asistenteReconocedor = new AsistenteReconocimiento();
  asistenteReconocedor.lang = asistenteIdiomaVoz;
  asistenteReconocedor.interimResults = false;
  asistenteMarcarMicrofono(ui, true);

  asistenteReconocedor.addEventListener("result", (e) => asistenteEnviarPregunta(ui, e.results[0][0].transcript, true));
  asistenteReconocedor.addEventListener("error", (e) => {
    if (e.error === "not-allowed" || e.error === "service-not-allowed") asistenteAgregarMensaje(ui, t("asistente.errorMicrofono"), "error");
    else if (e.error === "no-speech") asistenteAgregarMensaje(ui, t("asistente.errorNoEscuche"), "error");
    else if (e.error === "network") asistenteAgregarMensaje(ui, t("asistente.errorVozServicio"), "error");
    else if (e.error === "audio-capture") asistenteAgregarMensaje(ui, t("asistente.errorSinMicrofono"), "error");
    else if (e.error !== "aborted") console.error("Error del micrófono:", e.error);
    asistenteModoVoz = false;
  });
  asistenteReconocedor.addEventListener("end", () => {
    asistenteMarcarMicrofono(ui, false);
    asistenteReconocedor = null;
  });
  asistenteReconocedor.start();
};


// ===== Eventos =====
const asistenteContenedor = document.querySelector("#asistente");

if (asistenteContenedor) {
  const ui = asistenteMontar(asistenteContenedor);

  ui.boton.addEventListener("click", () => asistenteAbrirOCerrar(ui));
  ui.cerrar.addEventListener("click", () => asistenteAbrirOCerrar(ui, false));
  ui.nueva.addEventListener("click", () => asistenteNuevaConversacion(ui));
  ui.sonido.addEventListener("click", () => asistenteCambiarSonido(ui));
  ui.adjuntar.addEventListener("click", () => ui.archivo.click());
  ui.archivo.addEventListener("change", () => asistenteElegirFoto(ui));
  ui.fotoQuitar.addEventListener("click", () => {
    asistenteMostrarFoto(ui, null);
    ui.campo.focus();
  });
  ui.lista.addEventListener("click", (e) => {
    const sugerencia = e.target.closest(".asistente__sugerencia");
    if (sugerencia) asistenteEnviarPregunta(ui, sugerencia.textContent);
  });
  ui.ventana.addEventListener("keydown", (e) => {
    if (e.key === "Escape") asistenteAbrirOCerrar(ui, false);
  });
  ui.formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const pregunta = ui.campo.value;
    ui.campo.value = "";
    asistenteEnviarPregunta(ui, pregunta);
  });

  // Otra pantalla puede pedirle algo al asistente, por ejemplo "Resumir con IA" en la 17 Interesados
  document.addEventListener("rf:preguntar-asistente", (e) => {
    asistenteAbrirOCerrar(ui, true);
    asistenteEnviarPregunta(ui, e.detail);
  });

  // "Ayuda" del menú abre el asistente; en las pantallas sin asistente lleva a "Cómo funciona"
  document.querySelectorAll('a[data-i18n$="nav.ayuda"]').forEach((enlace) => {
    enlace.addEventListener("click", (e) => {
      e.preventDefault();
      asistenteAbrirOCerrar(ui, true);
    });
  });

  if (AsistenteReconocimiento) ui.microfono.addEventListener("click", () => asistenteEscuchar(ui));
  else ui.microfono.hidden = true; // el navegador no tiene reconocimiento de voz

  window.speechSynthesis?.getVoices(); // las voces cargan en segundo plano
}
