import { useState } from 'react';
import { Link } from 'react-router-dom';
import { validarFormularioCompleto } from '../utils/validators';

/**
 * Formulario de contacto con validación del lado del cliente.
 */
function Contact() {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });
  const [feedback, setFeedback] = useState({ mensaje: '', tipo: '' });

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFeedback({ mensaje: '', tipo: '' });
  };

  const manejarSubmit = (evento) => {
    evento.preventDefault();

    const errores = validarFormularioCompleto(formData);

    if (errores.length > 0) {
      setFeedback({ mensaje: errores.join(' '), tipo: 'error' });
      return;
    }

    setFeedback({
      mensaje: '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.',
      tipo: 'success',
    });
    setFormData({ nombre: '', email: '', mensaje: '' });
  };

  return (
    <section className="contact section" id="contacto" aria-labelledby="contact-title">
      <div className="container">
        <h2 className="section__title" id="contact-title">
          Contáctanos
        </h2>
        <p className="section__subtitle">
          Estamos listos para ayudarte a lucir y sentirte mejor
        </p>

        <div className="contact__wrapper">
          <form className="contact__form" onSubmit={manejarSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="nombre" className="form-group__label">
                Nombre completo
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                className="form-group__input"
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-group__label">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-group__input"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mensaje" className="form-group__label">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                className="form-group__textarea"
                rows="5"
                placeholder="Cuéntanos qué tratamiento te interesa..."
                value={formData.mensaje}
                onChange={manejarCambio}
                required
              />
            </div>

            <button type="submit" className="btn btn--full">
              Enviar mensaje
            </button>

            {feedback.mensaje && (
              <div
                className={`form-feedback form-feedback--${feedback.tipo}`}
                role="alert"
                aria-live="polite"
                style={{ display: 'block' }}
              >
                {feedback.mensaje}
              </div>
            )}
          </form>

          <div className="contact__info">
            <h3 className="contact__info-title">¿Prefieres escribirnos directamente?</h3>
            <p className="contact__info-text">
              Contáctanos por WhatsApp o síguenos en Instagram para ver resultados reales
              y promociones exclusivas.
            </p>
            <div className="contact__social">
              <Link
                to="/proximamente"
                className="contact__social-link contact__social-link--whatsapp"
                aria-label="Contactar por WhatsApp"
              >
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                WhatsApp
              </Link>
              <Link
                to="/proximamente"
                className="contact__social-link contact__social-link--instagram"
                aria-label="Seguir en Instagram"
              >
                <i className="fa-brands fa-instagram" aria-hidden="true" />
                Instagram
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
