// Validación compartida: conserva las ayudas y agrega un destino exclusivo para el error.
agregarTextos({
  es_419: { 'val.required': 'Completa este campo.', 'val.email': 'Escribe un correo válido, por ejemplo nombre@upc.edu.pe.', 'val.short': 'Revisa la longitud mínima indicada.', 'val.pattern': 'Revisa el formato indicado para este campo.', 'val.range': 'El valor está fuera del rango permitido.', 'val.invalid': 'Revisa este dato.', 'val.spaces': 'Escribe un valor que no contenga solo espacios.' },
  en_US: { 'val.required': 'Complete this field.', 'val.email': 'Enter a valid email, for example name@upc.edu.pe.', 'val.short': 'Check the minimum length shown.', 'val.pattern': 'Check the required format for this field.', 'val.range': 'The value is outside the allowed range.', 'val.invalid': 'Check this value.', 'val.spaces': 'Enter a value other than spaces.' }
});

const rfCampos = form => [...form.elements].filter(campo => campo.willValidate && !['submit', 'button', 'reset'].includes(campo.type));
const rfDestinoError = campo => {
  const ids = (campo.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
  let destino = ids.map(id => document.getElementById(id)).find(el => el && (el.dataset.validationError !== undefined || /error/.test(el.id)));
  if (!destino) {
    destino = document.createElement('p');
    destino.id = `${campo.id || campo.name || 'campo'}-error-${[...campo.form.elements].indexOf(campo)}`;
    destino.className = 'rf-field-error';
    destino.dataset.validationError = '';
    campo.insertAdjacentElement('afterend', destino);
    campo.setAttribute('aria-describedby', [...ids, destino.id].join(' '));
  }
  return destino;
};
const rfClaveError = campo => {
  if (campo.dataset.errorKey) return campo.dataset.errorKey;
  if (campo.validity.valueMissing) return 'val.required';
  if (campo.required && campo.type !== 'checkbox' && campo.type !== 'radio' && !campo.value.trim()) return 'val.spaces';
  if (campo.validity.typeMismatch) return campo.type === 'email' ? 'val.email' : 'val.invalid';
  if (campo.validity.tooShort || (campo.minLength > 0 && campo.value && campo.value.length < campo.minLength)) return 'val.short';
  if (campo.validity.patternMismatch) return 'val.pattern';
  if (campo.validity.rangeUnderflow || campo.validity.rangeOverflow) return 'val.range';
  return campo.validity.valid ? '' : 'val.invalid';
};
const validarCampo = campo => {
  const clave = rfClaveError(campo);
  const destino = rfDestinoError(campo);
  destino.textContent = clave ? `⚠ ${t(clave)}` : '';
  destino.hidden = !clave;
  campo.setAttribute('aria-invalid', String(Boolean(clave)));
  return !clave;
};
const validarFormulario = form => {
  const invalidos = rfCampos(form).filter(campo => !validarCampo(campo));
  // Varios radios o dígitos pueden compartir el mismo mensaje de error.
  invalidos.forEach(validarCampo);
  invalidos[0]?.focus();
  return invalidos.length === 0;
};
const configurarValidacion = form => {
  if (form.dataset.validacionLista) return;
  form.dataset.validacionLista = 'true';
  form.noValidate = true;
  form.addEventListener('focusout', event => {
    if (rfCampos(form).includes(event.target)) validarCampo(event.target);
  });
  form.addEventListener('input', event => {
    if (event.target.getAttribute('aria-invalid') === 'true') validarCampo(event.target);
  });
  form.addEventListener('submit', event => {
    if (!validarFormulario(form)) event.preventDefault();
  });
};
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('form').forEach(configurarValidacion));
