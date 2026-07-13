import { Link, useLocation } from 'react-router-dom';

/**
 * Barra de navegación principal.
 * Usa <Link> de React Router en lugar de etiquetas <a> internas.
 */
function Navbar() {
  const location = useLocation();
  const esLanding = location.pathname === '/';

  const enlacesSeccion = [
    { hash: '#inicio', label: 'Inicio' },
    { hash: '#tratamientos', label: 'Tratamientos' },
    { hash: '#precios', label: 'Precios' },
    { hash: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="header" id="inicio">
      <div className="header__container">
        <Link to="/" className="header__logo">
          Marcell&apos;s
        </Link>

        <nav className="nav" aria-label="Navegación principal">
          <ul className="nav__list">
            {esLanding ? (
              enlacesSeccion.map(({ hash, label }) => (
                <li key={hash}>
                  <Link to={`/${hash}`} className="nav__link">
                    {label}
                  </Link>
                </li>
              ))
            ) : (
              <li>
                <Link to="/" className="nav__link">
                  Volver al sitio
                </Link>
              </li>
            )}
            <li>
              <Link to="/admin" className="nav__link nav__link--admin">
                Admin
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
