import { Link } from 'react-router-dom';

function ProximamenteView() {
  return (
    <>
      <header className="header">
        <div className="header__container">
          <Link to="/" className="header__logo">
            Marcell&apos;s
          </Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__content">
            <div className="treatment-card__icon">
              <i className="fa-solid fa-person-digging" aria-hidden="true" />
            </div>
            <h1 className="hero__title">¡Página en construcción!</h1>
            <p className="hero__subtitle">
              Nuestras redes sociales estarán disponibles muy pronto. Vuelve a visitarnos para conocer más novedades.
            </p>
            <Link to="/" className="btn">
              Volver al inicio
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default ProximamenteView;
