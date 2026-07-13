const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarNombre(nombre) {
  const limpio = nombre.trim();
  if (limpio.length === 0) return 'El nombre es obligatorio.';
  if (limpio.length <= 3) return 'El nombre debe tener más de 3 caracteres.';
  return null;
}

export function validarEmail(email) {
  const limpio = email.trim();
  if (limpio.length === 0) return 'El correo electrónico es obligatorio.';
  if (!REGEX_EMAIL.test(limpio)) return 'Ingresa un correo electrónico válido (ej: nombre@dominio.cl).';
  return null;
}

export function validarMensaje(mensaje) {
  const limpio = mensaje.trim();
  if (limpio.length === 0) return 'El mensaje es obligatorio.';
  if (limpio.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
  return null;
}

export function validarFormularioCompleto({ nombre, email, mensaje }) {
  const errores = [];
  const errorNombre = validarNombre(nombre);
  const errorEmail = validarEmail(email);
  const errorMensaje = validarMensaje(mensaje);

  if (errorNombre) errores.push(errorNombre);
  if (errorEmail) errores.push(errorEmail);
  if (errorMensaje) errores.push(errorMensaje);

  return errores;
}
