const rfCargarPerfil = () => {
  const usuario = rfUsuarioActual();
  if (!usuario || usuario.rol !== 'estudiante' || !usuario.verificado) return;
  const form = document.getElementById('profile-form');
  ['nombre', 'correo', 'celular', 'carrera', 'sobreMi'].forEach(nombre => { form.elements[nombre].value = usuario[nombre] || ''; });
  Object.entries(usuario.preferencias || rfPreferenciasIniciales()).forEach(([nombre, valor]) => {
    [...form.querySelectorAll('input[type="radio"]')].filter(campo => campo.name === nombre).forEach(campo => { campo.checked = campo.value === valor; });
  });
  document.getElementById('profile-initials').textContent = usuario.nombre.trim().split(/\s+/).slice(0, 2).map(parte => parte[0]).join('').toUpperCase();
  document.getElementById('profile-career').textContent = usuario.carrera || '';
  rfPintarCabecera();
};
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('profile-form');
  if (!form) return;
  try { rfCargarPerfil(); } catch { rfMostrarEstado('acceso.storage', true); }
  form.addEventListener('submit', event => {
    event.preventDefault(); rfLimpiarEstado();
    if (!validarFormulario(form)) return;
    rfConCarga(form, () => {
      const usuario = rfUsuarioActual();
      if (!usuario || usuario.rol !== 'estudiante' || !usuario.verificado) { rfProtegerRuta(); return; }
      const preferencias = {};
      ['descanso', 'visitas', 'limpieza', 'ruido', 'mascotas'].forEach(nombre => { preferencias[nombre] = form.elements[nombre].value; });
      rfGuardarUsuario({ ...usuario, nombre: form.nombre.value.trim(), celular: form.celular.value.trim(), carrera: form.carrera.value.trim(), sobreMi: form.sobreMi.value.trim(), preferencias });
      rfCargarPerfil(); rfMostrarEstado('acceso.saved');
    });
  });
  document.getElementById('discard-profile').addEventListener('click', () => {
    try {
      rfCargarPerfil();
      form.querySelectorAll('[aria-invalid]').forEach(campo => campo.removeAttribute('aria-invalid'));
      form.querySelectorAll('[data-validation-error]').forEach(error => { error.hidden = true; error.textContent = ''; });
      rfMostrarEstado('acceso.discarded');
    } catch { rfMostrarEstado('acceso.storage', true); }
  });
});
