/**
 * Cliente para la API pública mindicador.cl.
 * Obtiene valores de referencia del dólar y la UF en Chile.
 */

const BASE_URL = 'https://mindicador.cl/api';

/**
 * Obtiene el valor más reciente de un indicador económico.
 * @param {'dolar'|'uf'} indicador - Código del indicador en mindicador.cl
 * @returns {Promise<number>} Valor numérico del indicador en CLP
 */
export async function obtenerIndicador(indicador) {
  const respuesta = await fetch(`${BASE_URL}/${indicador}`);

  if (!respuesta.ok) {
    throw new Error(`Error al consultar ${indicador}: ${respuesta.status}`);
  }

  const datos = await respuesta.json();

  if (!datos?.serie?.length) {
    throw new Error(`No se encontraron datos para ${indicador}.`);
  }

  const valor = Number(datos.serie[0].valor);

  if (!Number.isFinite(valor) || valor <= 0) {
    throw new Error(`Valor inválido recibido para ${indicador}.`);
  }

  return valor;
}

/**
 * Obtiene dólar y UF en una sola operación paralela.
 */
export async function obtenerIndicadoresEconomicos() {
  const [dolar, uf] = await Promise.all([
    obtenerIndicador('dolar'),
    obtenerIndicador('uf'),
  ]);

  return { dolar, uf };
}
