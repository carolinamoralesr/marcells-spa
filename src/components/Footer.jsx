import { Link } from 'react-router-dom';

/**
 * Pie de página con enlaces a redes sociales.
 * Los enlaces de WhatsApp/Instagram ahora navegan a la vista de próximamente.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__brand">Marcell&apos;s</p>

        <div className="footer__social">
          <Link to="/proximamente" className="footer__social-link" aria-label="Instagram de Marcell's">
            <i className="fa-brands fa-instagram" aria-hidden="true" />
          </Link>
          <Link to="/proximamente" className="footer__social-link" aria-label="WhatsApp de Marcell's">
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
          </Link>
        </div>

        <p className="footer__copy">
          &copy; 2026 Marcell&apos;s. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
