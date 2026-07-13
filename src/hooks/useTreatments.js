import { useState, useEffect, useCallback } from 'react';
import { obtenerTratamientos } from '../services/treatmentStorage';
import { STORAGE_EVENT } from '../data/initialTreatments';

/**
 * Hook personalizado que sincroniza el catálogo de tratamientos
 * con localStorage y escucha cambios desde otras vistas (ej. /admin).
 */
export function useTreatments() {
  const [tratamientos, setTratamientos] = useState(() => obtenerTratamientos());

  const recargar = useCallback(() => {
    setTratamientos(obtenerTratamientos());
  }, []);

  useEffect(() => {
    const manejarActualizacion = () => recargar();

    window.addEventListener(STORAGE_EVENT, manejarActualizacion);
    window.addEventListener('storage', manejarActualizacion);

    return () => {
      window.removeEventListener(STORAGE_EVENT, manejarActualizacion);
      window.removeEventListener('storage', manejarActualizacion);
    };
  }, [recargar]);

  return { tratamientos, recargar, setTratamientos };
}
