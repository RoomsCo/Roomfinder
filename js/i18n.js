// Motor de idiomas (es_419 y en_US). Cada área registra sus textos con agregarTextos
// y marca el HTML con data-i18n="clave". Al cargar la página se aplica el idioma guardado.

const textos = { es_419: {}, en_US: {} };

const agregarTextos = ({ es_419 = {}, en_US = {} }) => {
  Object.assign(textos.es_419, es_419);
  Object.assign(textos.en_US, en_US);
};

const idiomaActual = () => leerDatos("rf_idioma", "es_419");

const t = (clave) => textos[idiomaActual()][clave] ?? textos.es_419[clave] ?? clave;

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
};

document.addEventListener("DOMContentLoaded", () => aplicarIdioma(idiomaActual()));
