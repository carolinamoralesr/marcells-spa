import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Treatments from '../components/Treatments';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Cotizador from '../components/Cotizador';
import { useTreatments } from '../hooks/useTreatments';

/**
 * Vista principal del cliente (landing page).
 * Orquesta componentes y gestiona el estado de la cotización con useState.
 */
function LandingView() {
  const { tratamientos } = useTreatments();
  const [cotizacion, setCotizacion] = useState([]);
  const [notificacion, setNotificacion] = useState('');
  const location = useLocation();

  // Scroll suave hacia secciones cuando la URL contiene hash (/#tratamientos)
  useEffect(() => {
    if (!location.hash) return;

    const id = location.hash.replace('#', '');
    const elemento = document.getElementById(id);

    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  const agregarACotizacion = useCallback(
    (id) => {
      const tratamiento = tratamientos.find((t) => t.id === id);
      if (!tratamiento) return;

      setCotizacion((prev) => {
        const yaExiste = prev.some((item) => item.id === id);

        if (yaExiste) {
          setNotificacion(`"${tratamiento.titulo}" ya está en tu cotización.`);
          return prev;
        }

        setNotificacion(`"${tratamiento.titulo}" añadido correctamente.`);
        return [...prev, { ...tratamiento }];
      });
    },
    [tratamientos]
  );

  const vaciarCotizacion = () => {
    if (cotizacion.length === 0) {
      setNotificacion('La cotización ya está vacía.');
      return;
    }

    setCotizacion([]);
    setNotificacion('Cotización vaciada correctamente.');
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Treatments tratamientos={tratamientos} onAgregar={agregarACotizacion} />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <Cotizador
        items={cotizacion}
        onVaciar={vaciarCotizacion}
        notificacion={notificacion}
        onLimpiarNotificacion={() => setNotificacion('')}
      />
    </>
  );
}

export default LandingView;
