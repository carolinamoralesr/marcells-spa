import { TRATAMIENTOS_INICIALES, STORAGE_KEY, STORAGE_EVENT } from '../data/initialTreatments';

/**
 * Sanitiza un string eliminando etiquetas HTML y recortando espacios.
 * Previene almacenar contenido malicioso en localStorage.
 */
function sanitizarTexto(valor) {
  if (typeof valor !== 'string') return '';
  return valor.replace(/<[^>]*>/g, '').trim();
}

/**
 * Valida y normaliza un objeto de tratamiento antes de persistirlo.
 * @param {object} raw - Datos crudos del formulario o edición
 * @returns {object|null} Objeto limpio o null si es inválido
 */
function sanitizarTratamiento(raw) {
  const titulo = sanitizarTexto(raw.titulo);
  const descripcion = sanitizarTexto(raw.descripcion);
  const icono = sanitizarTexto(raw.icono);
  const precio = Number(raw.precio);
  const id = Number(raw.id);

  if (!titulo || !descripcion || !icono) return null;
  if (!Number.isFinite(precio) || precio <= 0) return null;
  if (!Number.isFinite(id) || id <= 0) return null;

  return { id, titulo, descripcion, icono, precio: Math.round(precio) };
}

// Recomendación de IA: Se sanitizan y validan todos los campos antes de
// guardarlos en localStorage porque el almacenamiento del navegador persiste
// datos en texto plano accesibles vía consola; filtrar HTML, validar tipos
// numéricos y rechazar objetos malformados reduce riesgos de XSS al re-renderizar
// esos datos como JSX y mantiene la integridad del catálogo administrable.

/**
 * Lee el catálogo desde localStorage. Si no existe, inicializa con datos seed.
 */
export function obtenerTratamientos() {
  try {
    const almacenado = localStorage.getItem(STORAGE_KEY);

    if (!almacenado) {
      guardarTratamientos(TRATAMIENTOS_INICIALES);
      return [...TRATAMIENTOS_INICIALES];
    }

    const parsed = JSON.parse(almacenado);

    if (!Array.isArray(parsed)) {
      guardarTratamientos(TRATAMIENTOS_INICIALES);
      return [...TRATAMIENTOS_INICIALES];
    }

    const sanitizados = parsed
      .map((item) => sanitizarTratamiento(item))
      .filter(Boolean);

    return sanitizados.length > 0 ? sanitizados : [...TRATAMIENTOS_INICIALES];
  } catch {
    guardarTratamientos(TRATAMIENTOS_INICIALES);
    return [...TRATAMIENTOS_INICIALES];
  }
}

/**
 * Persiste el arreglo completo de tratamientos en localStorage.
 */
export function guardarTratamientos(tratamientos) {
  const listaSanitizada = tratamientos
    .map((item) => sanitizarTratamiento(item))
    .filter(Boolean);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(listaSanitizada));
  window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: listaSanitizada }));
}

/**
 * Crea un nuevo tratamiento y lo agrega al catálogo.
 */
export function crearTratamiento(datos) {
  const actuales = obtenerTratamientos();
  const nuevoId = actuales.length > 0 ? Math.max(...actuales.map((t) => t.id)) + 1 : 1;

  const nuevo = sanitizarTratamiento({ ...datos, id: nuevoId });
  if (!nuevo) throw new Error('Datos de tratamiento inválidos.');

  const actualizados = [...actuales, nuevo];
  guardarTratamientos(actualizados);
  return nuevo;
}

/**
 * Actualiza el precio (u otros campos) de un tratamiento existente.
 */
export function actualizarTratamiento(id, cambios) {
  const actuales = obtenerTratamientos();
  const indice = actuales.findIndex((t) => t.id === id);

  if (indice === -1) throw new Error('Tratamiento no encontrado.');

  const actualizado = sanitizarTratamiento({ ...actuales[indice], ...cambios, id });
  if (!actualizado) throw new Error('Datos de actualización inválidos.');

  const copia = [...actuales];
  copia[indice] = actualizado;
  guardarTratamientos(copia);
  return actualizado;
}

/**
 * Elimina un tratamiento del catálogo por su id.
 */
export function eliminarTratamiento(id) {
  const actuales = obtenerTratamientos();
  const filtrados = actuales.filter((t) => t.id !== id);

  if (filtrados.length === actuales.length) {
    throw new Error('Tratamiento no encontrado.');
  }

  guardarTratamientos(filtrados);
}
