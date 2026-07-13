import { formatearPrecioCLP } from '../utils/formatters';

/**
 * Tarjeta individual de tratamiento estético.
 * Recibe datos vía props y emite evento de agregar a cotización.
 */
function TreatmentCard({ tratamiento, onAgregar }) {
  const { id, titulo, descripcion, icono, precio } = tratamiento;

  return (
    <article className="treatment-card">
      <div className="treatment-card__icon">
        <i className={icono} aria-hidden="true" />
      </div>
      <h3 className="treatment-card__title">{titulo}</h3>
      <p className="treatment-card__desc">{descripcion}</p>
      <p className="treatment-card__price">{formatearPrecioCLP(precio)}</p>
      <button type="button" className="btn-add" onClick={() => onAgregar(id)}>
        Añadir a Cotización
      </button>
    </article>
  );
}

export default TreatmentCard;
