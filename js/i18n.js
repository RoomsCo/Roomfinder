// Motor de idiomas (es_419 y en_US). Cada área registra sus textos con agregarTextos
// y marca el HTML con data-i18n="clave". Al cargar la página se aplica el idioma guardado.
// Atributos: data-i18n (texto), data-i18n-aria (aria-label), data-i18n-placeholder y data-i18n-alt.
// Botón de idioma reutilizable: cualquier <button data-cambiar-idioma> cambia entre los dos idiomas.

const textos = { es_419: {}, en_US: {} };

const agregarTextos = ({ es_419 = {}, en_US = {} }) => {
  Object.assign(textos.es_419, es_419);
  Object.assign(textos.en_US, en_US);
};

agregarTextos({
  es_419: {
    "idioma.cambiar": "Cambiar idioma a inglés",
    "idioma.actual": "Idioma: español",
  },
  en_US: {
    "idioma.cambiar": "Switch language to Spanish",
    "idioma.actual": "Language: English",
  },
});

const idiomasDisponibles = ["es_419", "en_US"];

const idiomaActual = () => {
  const idioma = leerDatos("rf_idioma", "es_419");
  return idiomasDisponibles.includes(idioma) ? idioma : "es_419";
};

const t = (clave) => textos[idiomaActual()][clave] ?? textos.es_419[clave] ?? clave;

// Marca en cada botón de idioma cuál está activo y qué hará al pulsarlo.
const pintarBotonesIdioma = () => {
  const idioma = idiomaActual();
  document.querySelectorAll("[data-cambiar-idioma]").forEach((boton) => {
    boton.setAttribute("aria-label", `${t("idioma.actual")}. ${t("idioma.cambiar")}`);
    boton.querySelectorAll("[data-idioma]").forEach((opcion) => {
      opcion.classList.toggle("is-active", opcion.dataset.idioma === idioma);
    });
  });
};

const aplicarIdioma = (idioma) => {
  guardarDatos("rf_idioma", idioma);
  document.documentElement.lang = idioma === "en_US" ? "en" : "es";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.dataset.i18nAlt);
  });
  pintarBotonesIdioma();
  document.dispatchEvent(new CustomEvent("idiomacambiado", { detail: { idioma } }));
};

const alternarIdioma = () => aplicarIdioma(idiomaActual() === "es_419" ? "en_US" : "es_419");

// Activa todos los botones con data-cambiar-idioma de la página. Se llama sola al cargar.
const activarBotonesIdioma = () => {
  document.querySelectorAll("[data-cambiar-idioma]").forEach((boton) => {
    if (boton.dataset.idiomaListo) return;
    boton.dataset.idiomaListo = "true";
    boton.addEventListener("click", alternarIdioma);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  activarBotonesIdioma();
  aplicarIdioma(idiomaActual());
});
