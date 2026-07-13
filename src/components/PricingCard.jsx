import { Link } from 'react-router-dom';

/**
 * Tarjeta de plan de precios reutilizable.
 */
function PricingCard({ nombre, precio, periodo, features, destacado = false }) {
  return (
    <article className={`pricing-card${destacado ? ' pricing-card--featured' : ''}`}>
      {destacado && <span className="pricing-card__badge">Más popular</span>}
      <h3 className="pricing-card__name">{nombre}</h3>
      <p className="pricing-card__price">
        <span className="pricing-card__currency">$</span>
        {precio}
        <span className="pricing-card__period">/ {periodo}</span>
      </p>
      <ul className="pricing-card__features">
        {features.map((feature) => (
          <li key={feature}>
            <i className="fa-solid fa-check" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <Link to="/#contacto" className={`btn${destacado ? '' : ' btn--outline'}`}>
        Reservar
      </Link>
    </article>
  );
}

export default PricingCard;
