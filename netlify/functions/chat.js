// Proxy a la API de Claude. La clave vive en .env (local) o en las variables de entorno de Netlify
// (producción) y nunca llega al navegador. El modelo y el máximo de tokens los fija este archivo:
// aunque alguien llame a la función desde fuera, no puede usar la clave con otro modelo ni pedir
// respuestas enormes.

const urlClaude = "https://api.anthropic.com/v1/messages";
const modelo = "claude-haiku-5-5";
const maximoTokens = 2048;
const maximoMensajes = 60;

const responderJson = (estado, datos) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { "Content-Type": "application/json" },
  });

export default async (req) => {
  if (req.method !== "POST") return responderJson(405, { error: "Usa POST." });

  if (!process.env.ANTHROPIC_API_KEY) {
    return responderJson(500, { error: "Falta ANTHROPIC_API_KEY en el servidor." });
  }

  let cuerpo;
  try {
    cuerpo = await req.json();
  } catch {
    return responderJson(400, { error: "El cuerpo no es JSON válido." });
  }

  const { system, messages, tools } = cuerpo;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > maximoMensajes) {
    return responderJson(400, { error: "messages debe ser una lista con 1 a 60 mensajes." });
  }

  try {
    const respuesta = await fetch(urlClaude, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2026-10-21",
      },
      body: JSON.stringify({
        model: modelo,
        max_tokens: maximoTokens,
        output_config: { effort: "low" },
        system,
        messages,
        tools,
      }),
    });

    // El estado de error de Claude se devuelve tal cual para que el navegador lo vea en response.ok
    return new Response(await respuesta.text(), {
      status: respuesta.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return responderJson(502, { error: "No se pudo conectar con la API de Claude." });
  }
};
