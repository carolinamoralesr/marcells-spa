/**
 * Datos iniciales del catálogo de tratamientos.
 * Se usan como seed la primera vez que se carga la aplicación.
 */
export const TRATAMIENTOS_INICIALES = [
  {
    id: 1,
    titulo: 'Ácido Hialurónico',
    descripcion: 'Hidratación profunda y volumen natural para labios, pómulos y surcos faciales.',
    icono: 'fa-solid fa-droplet',
    precio: 120000,
  },
  {
    id: 2,
    titulo: 'Toxina Botulínica',
    descripcion: 'Suaviza líneas de expresión y arrugas dinámicas con resultados naturales y seguros.',
    icono: 'fa-solid fa-syringe',
    precio: 150000,
  },
  {
    id: 3,
    titulo: 'Microneedling',
    descripcion: 'Estimula la producción de colágeno para una piel más firme, luminosa y uniforme.',
    icono: 'fa-solid fa-wand-magic-sparkles',
    precio: 85000,
  },
  {
    id: 4,
    titulo: 'Plasma Rico en Plaquetas',
    descripcion: 'Regeneración celular con factores de crecimiento de tu propia sangre.',
    icono: 'fa-solid fa-heart-pulse',
    precio: 95000,
  },
  {
    id: 5,
    titulo: 'Pink Glow',
    descripcion: 'Tratamiento iluminador que aporta un tono rosado saludable y radiante a tu piel.',
    icono: 'fa-solid fa-spa',
    precio: 75000,
  },
  {
    id: 6,
    titulo: 'Amber Glow',
    descripcion: 'Revitaliza la piel con un brillo cálido ámbar, ideal para rostros apagados o cansados.',
    icono: 'fa-solid fa-sun',
    precio: 75000,
  },
];

export const STORAGE_KEY = 'marcells_tratamientos';
export const STORAGE_EVENT = 'marcells-tratamientos-updated';
