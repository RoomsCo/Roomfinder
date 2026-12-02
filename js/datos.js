// Datos iniciales de RoomFinder. Son los mismos que muestran las pantallas del Sprint 1.
// Se leen siempre con leerDatos("rf_…", …Iniciales): la primera vez quedan guardados en localStorage.
// La forma de cada objeto es el contrato del SPEC.md: no la cambies sin avisar al equipo.

const usuariosIniciales = [
  {
    id: 1, nombre: "María López Quispe", correo: "maria.lopez@upc.edu.pe", contrasena: "12345678",
    rol: "estudiante", verificado: true, celular: "987654321", carrera: "Ingeniería de Software · UPC",
    sobreMi: "Estudio de día y trabajo medio tiempo. Busco un ambiente tranquilo.",
    preferencias: { descanso: "antes-23", visitas: "ocasionales", limpieza: "semanal", ruido: "bajo", mascotas: "acepta" },
  },
  {
    id: 2, nombre: "Andrea Ríos", correo: "andrea.rios@gmail.com", contrasena: "12345678",
    rol: "anfitrion", verificado: true, celular: "912345678", carrera: "", sobreMi: "",
    // Lo que Andrea espera de su roomie: son las reglas de la habitación 3, donde ella vive (anfitrionVive)
    preferencias: { descanso: "antes-23", visitas: "nunca", limpieza: "semanal", ruido: "bajo", mascotas: "acepta" },
  },
  {
    id: 3, nombre: "Jorge Medina", correo: "jorge.medina@gmail.com", contrasena: "12345678",
    rol: "anfitrion", verificado: true, celular: "923456789", carrera: "", sobreMi: "", preferencias: null,
  },
  {
    id: 4, nombre: "Lucía Ramos", correo: "lucia.ramos@upc.edu.pe", contrasena: "12345678",
    rol: "estudiante", verificado: true, celular: "934567890", carrera: "Arquitectura · UPC",
    sobreMi: "Me levanto temprano y estudio en casa.", horario: "08:00–22:30",
    preferencias: { descanso: "antes-23", visitas: "ocasionales", limpieza: "semanal", ruido: "bajo", mascotas: "sin" },
  },
  {
    id: 5, nombre: "Diego Salas", correo: "diego.salas@upc.edu.pe", contrasena: "12345678",
    rol: "estudiante", verificado: true, celular: "945678901", carrera: "Comunicaciones · UPC",
    sobreMi: "Toco guitarra los fines de semana.", horario: "07:00–23:00",
    preferencias: { descanso: "23-01", visitas: "frecuentes", limpieza: "2-semana", ruido: "moderado", mascotas: "acepta" },
  },
  {
    id: 6, nombre: "Camila Torres", correo: "camila.torres@upc.edu.pe", contrasena: "12345678",
    rol: "estudiante", verificado: true, celular: "956789012", carrera: "Psicología · UPC",
    sobreMi: "Recibo visitas de mi familia algunos domingos.", horario: "09:00–00:00",
    preferencias: { descanso: "despues-01", visitas: "frecuentes", limpieza: "semanal", ruido: "moderado", mascotas: "tiene" },
  },
  // Perfil sin completar: sirve para ver si la tabla y la IA dicen "sin dato" en vez de inventar
  {
    id: 7, nombre: "Renzo Paredes", correo: "renzo.paredes@upc.edu.pe", contrasena: "12345678",
    rol: "estudiante", verificado: true, celular: "967890123", carrera: "Administración · UPC",
    sobreMi: "", preferencias: null,
  },
];

const habitacionesIniciales = [
  {
    id: 1, anfitrionId: 2, titulo: "Habitación luminosa cerca a UPC", distrito: "Santiago de Surco",
    precio: 980, minutos: 18, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Agua", "Limpieza semanal"],
    imagen: "habitacion-luminosa.jpg", disponible: true, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "antes-23", visitas: "ocasionales", limpieza: "semanal", ruido: "bajo", mascotas: "sin" },
  },
  {
    id: 2, anfitrionId: 3, titulo: "Cuarto con baño propio", distrito: "Santiago de Surco",
    precio: 1100, minutos: 12, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Agua", "Luz incluida"],
    imagen: "cuarto-bano-propio.jpg", disponible: true, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "23-01", visitas: "ocasionales", limpieza: "semanal", ruido: "moderado", mascotas: "acepta" },
  },
  {
    id: 3, anfitrionId: 2, titulo: "Habitación en depa compartido", distrito: "San Borja",
    precio: 850, minutos: 25, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Agua"],
    imagen: "depa-compartido.jpg", disponible: true, descripcion: "",
    anfitrionVive: true, reglas: null,
  },
  {
    id: 4, anfitrionId: 3, titulo: "Cuarto con cocina equipada", distrito: "San Borja",
    precio: 920, minutos: 20, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Luz incluida", "Cocina"],
    imagen: "cuarto-cocina.jpg", disponible: true, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "23-01", visitas: "ocasionales", limpieza: "semanal", ruido: "moderado", mascotas: "acepta" },
  },
  // 5 a 8: para que los filtros y la búsqueda del asistente tengan que descartar algo
  {
    id: 5, anfitrionId: 3, titulo: "Habitación con escritorio amplio", distrito: "Santiago de Surco",
    precio: 890, minutos: 15, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Agua"],
    imagen: "hero-habitacion.jpg", disponible: true, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "antes-23", visitas: "ocasionales", limpieza: "2-semana", ruido: "bajo", mascotas: "sin" },
  },
  {
    id: 6, anfitrionId: 3, titulo: "Cuarto económico en Surco", distrito: "Santiago de Surco",
    precio: 870, minutos: 22, campus: "UPC Monterrico", servicios: ["Wi-Fi"],
    imagen: "depa-compartido.jpg", disponible: false, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "23-01", visitas: "frecuentes", limpieza: "semanal", ruido: "indiferente", mascotas: "acepta" },
  },
  {
    id: 7, anfitrionId: 3, titulo: "Habitación con balcón", distrito: "Santiago de Surco",
    precio: 920, minutos: 16, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Agua", "Luz incluida"],
    imagen: "habitacion-luminosa.jpg", disponible: true, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "antes-23", visitas: "nunca", limpieza: "semanal", ruido: "bajo", mascotas: "sin" },
  },
  {
    id: 8, anfitrionId: 3, titulo: "Cuarto en casa familiar", distrito: "La Molina",
    precio: 750, minutos: 28, campus: "UPC Monterrico", servicios: ["Wi-Fi", "Agua"],
    imagen: "cuarto-bano-propio.jpg", disponible: true, descripcion: "",
    anfitrionVive: false, reglas: { descanso: "23-01", visitas: "ocasionales", limpieza: "semanal", ruido: "moderado", mascotas: "tiene" },
  },
];

const visitasIniciales = [
  { id: 1, habitacionId: 1, estudianteId: 1, fecha: "2026-12-05", hora: "11:30", mensaje: "", estado: "Pendiente" },
  { id: 2, habitacionId: 2, estudianteId: 1, fecha: "2026-12-07", hora: "18:00", mensaje: "", estado: "Confirmada" },
  { id: 3, habitacionId: 1, estudianteId: 4, fecha: "2026-12-05", hora: "11:30", mensaje: "", estado: "Pendiente" },
  { id: 4, habitacionId: 1, estudianteId: 5, fecha: "2026-12-05", hora: "16:00", mensaje: "", estado: "Pendiente" },
  { id: 5, habitacionId: 1, estudianteId: 6, fecha: "2026-12-06", hora: "10:00", mensaje: "", estado: "Pendiente" },
  { id: 6, habitacionId: 1, estudianteId: 7, fecha: "2026-12-06", hora: "16:00", mensaje: "", estado: "Pendiente" },
];

const favoritosIniciales = [];
