import { useState, useEffect } from 'react';
import { formatearPrecioCLP, formatearPrecioUSD, formatearUF } from '../utils/formatters';
import { obtenerIndicadoresEconomicos } from '../services/mindicadorApi';

/**
 * Panel flotante de cotización con conversión CLP → USD / UF vía API pública.
 */
function Cotizador({ items, onVaciar, notificacion, onLimpiarNotificacion }) {
  const [minimizado, setMinimizado] = useState(false);
  const [indicadores, setIndicadores] = useState({ dolar: null, uf: null });
  const [loading, setLoading] = useState(false);
  const [errorApi, setErrorApi] = useState('');
  const [conversionActiva, setConversionActiva] = useState(null);

  const total = items.reduce((suma, item) => suma + item.precio, 0);
  const visible = items.length > 0;

  // Recomendación de IA: useEffect con array de dependencias vacío ejecuta el fetch
  // de mindicador.cl una sola vez al montar el Cotizador, evitando solicitudes
  // redundantes en cada re-render del componente padre. El estado loading/error
  // se gestiona aparte para no bloquear la UI mientras se obtienen los indicadores.
  useEffect(() => {
    let cancelado = false;

    const cargarIndicadores = async () => {
      setLoading(true);
      setErrorApi('');

      try {
        const datos = await obtenerIndicadoresEconomicos();
        if (!cancelado) {
          setIndicadores(datos);
        }
      } catch (error) {
        if (!cancelado) {
          setErrorApi(error.message || 'No se pudieron obtener los indicadores económicos.');
        }
      } finally {
        if (!cancelado) {
          setLoading(false);
        }
      }
    };

    cargarIndicadores();

    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    if (!notificacion) return undefined;

    const timer = setTimeout(() => {
      onLimpiarNotificacion();
    }, 3000);

    return () => clearTimeout(timer);
  }, [notificacion, onLimpiarNotificacion]);

  const convertirTotal = (tipo) => {
    if (loading) return;
    if (errorApi) return;
    if (!indicadores.dolar || !indicadores.uf) return;

    setConversionActiva(tipo);
  };

  const renderConversion = () => {
    if (!conversionActiva || total === 0) return null;

    if (conversionActiva === 'usd' && indicadores.dolar) {
      const enUsd = total / indicadores.dolar;
      return (
        <p className="cotizador__conversion">
          Equivalente: <strong>{formatearPrecioUSD(enUsd)}</strong>
          <span className="cotizador__conversion-detalle">
            (Dólar: {formatearPrecioCLP(indicadores.dolar)})
          </span>
        </p>
      );
    }

    if (conversionActiva === 'uf' && indicadores.uf) {
      const enUf = total / indicadores.uf;
      return (
        <p className="cotizador__conversion">
          Equivalente: <strong>{formatearUF(enUf)}</strong>
          <span className="cotizador__conversion-detalle">
            (UF: {formatearPrecioCLP(indicadores.uf)})
          </span>
        </p>
      );
    }

    return null;
  };

  return (
    <aside
      className={`cotizador${visible ? ' cotizador--visible' : ''}${minimizado ? ' cotizador--minimizado' : ''}`}
      aria-label="Panel de cotización"
    >
      <div className="cotizador__header">
        <h3 className="cotizador__title">
          <i className="fa-solid fa-receipt" aria-hidden="true" /> Mi Cotización
        </h3>
        <button
          type="button"
          className="cotizador__toggle"
          aria-label="Minimizar cotizador"
          onClick={() => setMinimizado((prev) => !prev)}
        >
          <i className="fa-solid fa-chevron-down" aria-hidden="true" />
        </button>
      </div>

      <div className="cotizador__body">
        {items.length === 0 ? (
          <p className="cotizador__vacio">No has seleccionado tratamientos aún.</p>
        ) : (
          <ul className="cotizador__lista">
            {items.map((item) => (
              <li key={item.id} className="cotizador__item">
                <span className="cotizador__item-nombre">{item.titulo}</span>
                <span className="cotizador__item-precio">{formatearPrecioCLP(item.precio)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="cotizador__footer">
          <p className="cotizador__total">
            Total: <span>{formatearPrecioCLP(total)}</span>
          </p>

          {loading && (
            <p className="cotizador__estado cotizador__estado--loading">
              <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" /> Cargando indicadores...
            </p>
          )}

          {errorApi && (
            <p className="cotizador__estado cotizador__estado--error" role="alert">
              {errorApi}
            </p>
          )}

          {!loading && !errorApi && indicadores.dolar && (
            <div className="cotizador__conversiones">
              <button
                type="button"
                className="btn btn--outline cotizador__btn-convertir"
                onClick={() => convertirTotal('usd')}
                disabled={total === 0}
              >
                Convertir a USD
              </button>
              <button
                type="button"
                className="btn btn--outline cotizador__btn-convertir"
                onClick={() => convertirTotal('uf')}
                disabled={total === 0}
              >
                Convertir a UF
              </button>
            </div>
          )}

          {renderConversion()}

          <button
            type="button"
            className="btn btn--outline cotizador__btn-vaciar"
            onClick={onVaciar}
          >
            Vaciar cotización
          </button>
        </div>
      </div>

      {notificacion && (
        <p className="cotizador__notificacion cotizador__notificacion--activa" role="status">
          {notificacion}
        </p>
      )}
    </aside>
  );
}

export default Cotizador;
