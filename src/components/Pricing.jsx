import PricingCard from './PricingCard';

const PLANES = [
  {
    nombre: 'Esencial',
    precio: 150000,
    periodo: 'sesión',
    features: [
      'Consulta inicial gratuita',
      '1 tratamiento a elección',
      'Seguimiento post-tratamiento',
    ],
  },
  {
    nombre: 'Premium',
    precio: 380000,
    periodo: 'paquete',
    destacado: true,
    features: [
      '3 sesiones combinadas',
      'Plan personalizado',
      'Productos de cuidado incluidos',
      'Prioridad en agenda',
    ],
  },
  {
    nombre: 'Exclusivo',
    precio: 650000,
    periodo: 'programa',
    features: [
      '6 sesiones integrales',
      'Tratamientos combinados',
      'Asesoría nutricional',
      'Garantía de resultados',
    ],
  },
];

/**
 * Sección de planes y precios referenciales.
 */
function Pricing() {
  return (
    <section className="pricing section" id="precios" aria-labelledby="pricing-title">
      <div className="container">
        <h2 className="section__title" id="pricing-title">
          Planes y Precios
        </h2>
        <p className="section__subtitle">
          Opciones flexibles adaptadas a tus necesidades estéticas
        </p>

        <div className="pricing__grid">
          {PLANES.map((plan) => (
            <PricingCard key={plan.nombre} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
