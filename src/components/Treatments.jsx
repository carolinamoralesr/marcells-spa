import TreatmentCard from './TreatmentCard';

/**
 * Sección que renderiza dinámicamente el catálogo de tratamientos
 * leído desde localStorage.
 */
function Treatments({ tratamientos, onAgregar }) {
  return (
    <section className="treatments section" id="tratamientos" aria-labelledby="treatments-title">
      <div className="container">
        <h2 className="section__title" id="treatments-title">
          Nuestros Tratamientos
        </h2>
        <p className="section__subtitle">
          Tecnología de vanguardia para resultados naturales y duraderos
        </p>

        <div className="treatments__grid">
          {tratamientos.length === 0 ? (
            <p className="section__subtitle">No hay tratamientos disponibles por el momento.</p>
          ) : (
            tratamientos.map((tratamiento) => (
              <TreatmentCard
                key={tratamiento.id}
                tratamiento={tratamiento}
                onAgregar={onAgregar}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Treatments;
