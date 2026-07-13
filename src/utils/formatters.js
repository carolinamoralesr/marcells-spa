/**
 * Formatea un monto en pesos chilenos (CLP).
 */
export function formatearPrecioCLP(monto) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(monto);
}

/**
 * Formatea un monto en dólares estadounidenses (USD).
 */
export function formatearPrecioUSD(monto) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(monto);
}

/**
 * Formatea un valor en UF con 4 decimales.
 */
export function formatearUF(valor) {
  return `${valor.toFixed(4)} UF`;
}
