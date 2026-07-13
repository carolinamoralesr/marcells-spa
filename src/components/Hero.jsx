import { Link } from 'react-router-dom';

/**
 * Sección hero de la landing page con CTA principal.
 */
function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <h1 className="hero__title" id="hero-title">
          Realza tu belleza natural
        </h1>
        <p className="hero__subtitle">
          En Marcell&apos;s combinamos ciencia y arte para ofrecerte tratamientos estéticos
          personalizados que realzan tu confianza y bienestar.
        </p>
        <Link to="/#contacto" className="btn">
          Agenda tu cita
        </Link>
      </div>
    </section>
  );
}

export default Hero;
