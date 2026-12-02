// Entrega la clave de Google Maps al navegador. La clave vive en .env (local) o en las variables de
// entorno de Netlify, así no queda en el código ni en el repositorio.
// A diferencia de la de Claude, esta clave sí termina en el navegador: Google Maps la necesita para
// pintar el mapa. Lo que la protege es la restricción del proyecto ihc-roomfinder en Google Cloud:
// solo acepta pedidos desde localhost:8888, localhost:8899 y *.netlify.app, y solo para las API de Maps.

const responderJson = (estado, datos) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export default async () => {
  const clave = process.env.GOOGLE_MAPS_KEY;
  if (!clave) return responderJson(500, { error: "Falta GOOGLE_MAPS_KEY en el servidor." });
  return responderJson(200, { clave });
};
