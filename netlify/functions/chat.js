// Proxy al modelo de IA generativa del asistente (ERNIE 5.5 Flash de Baidu, mediante FreeRouter).
// La clave vive en .env (local) o en las variables de entorno de Netlify (producción) y nunca llega
// al navegador. El modelo y el máximo de tokens los fija este archivo: aunque alguien llame a la
// función desde fuera, no puede usar la clave con otro modelo ni pedir respuestas enormes.
//
// agent.js conversa con bloques (text, image, tool_use, tool_result) y lee stop_reason. FreeRouter
// usa el formato de chat completions (tool_calls y finish_reason). Esta función traduce en los dos
// sentidos, así el agente no depende del proveedor.

const urlIA = "https://oai.freerouter.mai.tf/v1/chat/completions";
const modelo = "baidu/ernie-5.5-flash-preview:free";
const maximoTokens = 2048;
const maximoMensajes = 60;
const avisoFoto =
  "[El usuario adjuntó una foto. No puedes verla: pídele que describa lo que muestra y no inventes lo que hay en ella.]";

const responderJson = (estado, datos) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { "Content-Type": "application/json" },
  });

// ===== Del formato del agente al del proveedor =====
const textoDeBloques = (contenido) =>
  typeof contenido === "string"
    ? contenido
    : contenido.filter((b) => b.type === "text").map((b) => b.text).join("\n");

const convertirMensaje = (mensaje) => {
  if (typeof mensaje.content === "string") return [{ role: mensaje.role, content: mensaje.content }];
  const bloques = mensaje.content;

  if (mensaje.role === "assistant") {
    const llamadas = bloques
      .filter((b) => b.type === "tool_use")
      .map((b) => ({ id: b.id, type: "function", function: { name: b.name, arguments: JSON.stringify(b.input ?? {}) } }));
    const texto = textoDeBloques(bloques);
    return [{ role: "assistant", content: texto || null, ...(llamadas.length ? { tool_calls: llamadas } : {}) }];
  }

  // Mensaje del usuario: los resultados de herramientas van cada uno en su propio mensaje "tool"
  const resultados = bloques
    .filter((b) => b.type === "tool_result")
    .map((b) => ({
      role: "tool",
      tool_call_id: b.tool_use_id,
      content: typeof b.content === "string" ? b.content : textoDeBloques(b.content ?? []),
    }));
  // El modelo no acepta imágenes: la foto se guarda en la publicación, pero al modelo le llega un aviso
  const partes = bloques
    .filter((b) => b.type === "text" || b.type === "image")
    .map((b) => ({ type: "text", text: b.type === "text" ? b.text : avisoFoto }));
  return partes.length ? [...resultados, { role: "user", content: partes }] : resultados;
};

const convertirHerramientas = (tools = []) =>
  tools.map((h) => ({
    type: "function",
    function: { name: h.name, description: h.description, parameters: h.input_schema },
  }));

// ===== Del formato del proveedor al del agente =====
const motivosDeParada = { tool_calls: "tool_use", length: "max_tokens", content_filter: "refusal" };

const leerArgumentos = (texto) => {
  try {
    return JSON.parse(texto || "{}");
  } catch {
    return {};
  }
};

const convertirRespuesta = (datos) => {
  const eleccion = datos.choices?.[0];
  const mensaje = eleccion?.message ?? {};
  const llamadas = mensaje.tool_calls ?? [];
  const content = [
    ...(mensaje.content ? [{ type: "text", text: mensaje.content }] : []),
    ...llamadas.map((l) => ({ type: "tool_use", id: l.id, name: l.function.name, input: leerArgumentos(l.function.arguments) })),
  ];
  const stop_reason = llamadas.length ? "tool_use" : motivosDeParada[eleccion?.finish_reason] ?? "end_turn";
  return { role: "assistant", content, stop_reason, model: modelo };
};

export default async (req) => {
  if (req.method !== "POST") return responderJson(405, { error: "Usa POST." });

  if (!process.env.IA_API_KEY) {
    return responderJson(500, { error: "Falta IA_API_KEY en el servidor." });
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

  const herramientas = convertirHerramientas(tools);
  const mensajes = [
    ...(system ? [{ role: "system", content: textoDeBloques(system) }] : []),
    ...messages.flatMap(convertirMensaje),
  ];

  try {
    const respuesta = await fetch(urlIA, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.IA_API_KEY}`,
      },
      body: JSON.stringify({
        model: modelo,
        max_tokens: maximoTokens,
        messages: mensajes,
        ...(herramientas.length ? { tools: herramientas } : {}),
      }),
    });

    // Si el proveedor responde con error, se devuelve su estado para que el navegador lo vea en response.ok
    if (!respuesta.ok) {
      return new Response(await respuesta.text(), {
        status: respuesta.status,
        headers: { "Content-Type": "application/json" },
      });
    }
    return responderJson(200, convertirRespuesta(await respuesta.json()));
  } catch {
    return responderJson(502, { error: "No se pudo conectar con el servicio de IA." });
  }
};
