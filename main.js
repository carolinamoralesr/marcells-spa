/**
 * ============================================================
 * Marcell's — Lógica principal (Vanilla JavaScript)
 * Centro de Tratamientos Estéticos
 * ============================================================
 * Este archivo gestiona:
 *  1. Renderizado dinámico de tratamientos desde un arreglo
 *  2. Sistema de cotización interactivo
 *  3. Validación del formulario de contacto
 * ============================================================
 */

/* ============================================================
   SECCIÓN 1: BASE DE DATOS SIMULADA (Arreglo de Objetos)
   ============================================================ */

/**
 * Arreglo que simula una base de datos de tratamientos estéticos.
 * Cada objeto contiene la información necesaria para renderizar
 * una tarjeta y calcular precios en el cotizador.
 */
const tratamientosDB = [
  {
    id: 1,
    titulo: 'Ácido Hialurónico',
    descripcion: 'Hidratación profunda y volumen natural para labios, pómulos y surcos faciales.',
    icono: 'fa-solid fa-droplet',
    precio: 120000
  },
  {
    id: 2,
    titulo: 'Toxina Botulínica',
    descripcion: 'Suaviza líneas de expresión y arrugas dinámicas con resultados naturales y seguros.',
    icono: 'fa-solid fa-syringe',
    precio: 150000
  },
  {
    id: 3,
    titulo: 'Microneedling',
    descripcion: 'Estimula la producción de colágeno para una piel más firme, luminosa y uniforme.',
    icono: 'fa-solid fa-wand-magic-sparkles',
    precio: 85000
  },
  {
    id: 4,
    titulo: 'Plasma Rico en Plaquetas',
    descripcion: 'Regeneración celular con factores de crecimiento de tu propia sangre.',
    icono: 'fa-solid fa-heart-pulse',
    precio: 95000
  },
  {
    id: 5,
    titulo: 'Pink Glow',
    descripcion: 'Tratamiento iluminador que aporta un tono rosado saludable y radiante a tu piel.',
    icono: 'fa-solid fa-spa',
    precio: 75000
  },
  {
    id: 6,
    titulo: 'Amber Glow',
    descripcion: 'Revitaliza la piel con un brillo cálido ámbar, ideal para rostros apagados o cansados.',
    icono: 'fa-solid fa-sun',
    precio: 75000
  }
];

/* ============================================================
   SECCIÓN 2: ESTADO DE LA COTIZACIÓN
   ============================================================ */

/**
 * Arreglo vacío que almacena los tratamientos seleccionados
 * por el usuario. Cada ítem es una copia del objeto del tratamiento.
 */
let cotizacionActual = [];

/* ============================================================
   SECCIÓN 3: UTILIDADES
   ============================================================ */

/**
 * Formatea un número como moneda chilena (CLP).
 * @param {number} monto - Valor numérico a formatear
 * @returns {string} Precio formateado, ej: "$120.000"
 */
function formatearPrecioCLP(monto) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0
  }).format(monto);
}

/**
 * Busca un tratamiento en la base de datos por su id.
 * @param {number} id - Identificador del tratamiento
 * @returns {object|undefined} Objeto del tratamiento o undefined si no existe
 */
function buscarTratamientoPorId(id) {
  return tratamientosDB.find((tratamiento) => tratamiento.id === id);
}

/* ============================================================
   SECCIÓN 4: RENDERIZADO DINÁMICO DE TRATAMIENTOS
   ============================================================ */

/**
 * Recorre el arreglo tratamientosDB y construye dinámicamente
 * las tarjetas de tratamiento dentro del contenedor .treatments__grid.
 * Usa document.createElement para crear cada elemento del DOM.
 */
function renderizarTratamientos() {
  const contenedorGrid = document.querySelector('.treatments__grid');

  if (!contenedorGrid) {
    console.error('No se encontró el contenedor .treatments__grid');
    return;
  }

  // Limpiamos el contenedor antes de renderizar (por si se vuelve a llamar)
  contenedorGrid.innerHTML = '';

  // Recorremos cada tratamiento del arreglo simulando una consulta a BD
  tratamientosDB.forEach((tratamiento) => {
    // --- Creación de la tarjeta (<article>) ---
    const tarjeta = document.createElement('article');
    tarjeta.classList.add('treatment-card');
    tarjeta.dataset.id = tratamiento.id;

    // --- Contenedor del ícono ---
    const contenedorIcono = document.createElement('div');
    contenedorIcono.classList.add('treatment-card__icon');

    const icono = document.createElement('i');
    icono.className = tratamiento.icono;
    icono.setAttribute('aria-hidden', 'true');
    contenedorIcono.appendChild(icono);

    // --- Título del tratamiento ---
    const titulo = document.createElement('h3');
    titulo.classList.add('treatment-card__title');
    titulo.textContent = tratamiento.titulo;

    // --- Descripción ---
    const descripcion = document.createElement('p');
    descripcion.classList.add('treatment-card__desc');
    descripcion.textContent = tratamiento.descripcion;

    // --- Precio referencial ---
    const precio = document.createElement('p');
    precio.classList.add('treatment-card__price');
    precio.textContent = formatearPrecioCLP(tratamiento.precio);

    // --- Botón "Añadir a Cotización" ---
    const botonAgregar = document.createElement('button');
    botonAgregar.type = 'button';
    botonAgregar.classList.add('btn-add');
    botonAgregar.textContent = 'Añadir a Cotización';
    botonAgregar.dataset.id = tratamiento.id;

    // Evento click: llama a agregarACotizacion con el id del tratamiento
    botonAgregar.addEventListener('click', () => {
      agregarACotizacion(tratamiento.id);
    });

    // Ensamblamos la tarjeta en el orden correcto
    tarjeta.appendChild(contenedorIcono);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(botonAgregar);

    // Inyectamos la tarjeta completa en el grid del DOM
    contenedorGrid.appendChild(tarjeta);
  });
}

// Recomendación de IA: Se usa textContent en lugar de innerHTML al asignar
// títulos y descripciones porque textContent trata el contenido como texto plano,
// evitando la ejecución de scripts maliciosos (XSS) si los datos provinieran
// de una fuente externa no confiable en el futuro.

/* ============================================================
   SECCIÓN 5: SISTEMA DE COTIZACIÓN INTERACTIVO
   ============================================================ */

/**
 * Agrega un tratamiento a la cotización actual si aún no fue incluido.
 * Usa estructuras de control y métodos de arreglo para validar duplicados.
 * @param {number} id - ID del tratamiento a agregar
 */
function agregarACotizacion(id) {
  const tratamiento = buscarTratamientoPorId(id);

  // Validamos que el tratamiento exista en la base de datos
  if (!tratamiento) {
    console.warn(`Tratamiento con id ${id} no encontrado.`);
    return;
  }

  // Verificamos si el tratamiento ya está en la cotización usando .some()
  const yaExiste = cotizacionActual.some((item) => item.id === id);

  if (yaExiste) {
    // Estructura if/else: informamos al usuario que ya fue agregado
    mostrarNotificacionCotizador(`"${tratamiento.titulo}" ya está en tu cotización.`);
  } else {
    // Si no está, lo agregamos al arreglo y actualizamos la vista
    cotizacionActual.push({ ...tratamiento });
    actualizarPanelCotizador();
    mostrarNotificacionCotizador(`"${tratamiento.titulo}" añadido correctamente.`);
  }
}

/**
 * Calcula el total sumando los precios de todos los ítems en cotizacionActual.
 * @returns {number} Suma total en CLP
 */
function calcularTotalCotizacion() {
  let total = 0;

  // Estructura de control: recorremos el arreglo y acumulamos precios
  for (let i = 0; i < cotizacionActual.length; i++) {
    total += cotizacionActual[i].precio;
  }

  return total;
}

/**
 * Vacía el arreglo de cotización y actualiza el panel en el DOM.
 */
function vaciarCotizacion() {
  if (cotizacionActual.length === 0) {
    mostrarNotificacionCotizador('La cotización ya está vacía.');
    return;
  }

  cotizacionActual = [];
  actualizarPanelCotizador();
  mostrarNotificacionCotizador('Cotización vaciada correctamente.');
}

/**
 * Crea el panel flotante del cotizador en el DOM (solo la primera vez).
 * Luego lo reutiliza para actualizar su contenido.
 */
function crearPanelCotizador() {
  // Evitamos duplicar el panel si ya existe
  if (document.getElementById('cotizador-panel')) {
    return;
  }

  const panel = document.createElement('aside');
  panel.id = 'cotizador-panel';
  panel.classList.add('cotizador');
  panel.setAttribute('aria-label', 'Panel de cotización');

  panel.innerHTML = `
    <div class="cotizador__header">
      <h3 class="cotizador__title">
        <i class="fa-solid fa-receipt" aria-hidden="true"></i> Mi Cotización
      </h3>
      <button type="button" class="cotizador__toggle" aria-label="Minimizar cotizador">
        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
      </button>
    </div>
    <div class="cotizador__body">
      <ul class="cotizador__lista" id="cotizador-lista"></ul>
      <p class="cotizador__vacio" id="cotizador-vacio">No has seleccionado tratamientos aún.</p>
      <div class="cotizador__footer">
        <p class="cotizador__total">
          Total: <span id="cotizador-total">${formatearPrecioCLP(0)}</span>
        </p>
        <button type="button" class="btn btn--outline cotizador__btn-vaciar" id="btn-vaciar-cotizacion">
          Vaciar cotización
        </button>
      </div>
    </div>
    <p class="cotizador__notificacion" id="cotizador-notificacion" role="status"></p>
  `;

  document.body.appendChild(panel);

  // Evento para vaciar la cotización
  document.getElementById('btn-vaciar-cotizacion').addEventListener('click', vaciarCotizacion);

  // Evento para minimizar/expandir el panel
  panel.querySelector('.cotizador__toggle').addEventListener('click', () => {
    panel.classList.toggle('cotizador--minimizado');
  });
}

/**
 * Actualiza la lista de ítems y el total en el panel del cotizador.
 * Modifica el DOM en tiempo real según el estado de cotizacionActual.
 */
function actualizarPanelCotizador() {
  const listaElementos = document.getElementById('cotizador-lista');
  const textoVacio = document.getElementById('cotizador-vacio');
  const totalElemento = document.getElementById('cotizador-total');

  if (!listaElementos || !textoVacio || !totalElemento) {
    return;
  }

  // Limpiamos la lista anterior
  listaElementos.innerHTML = '';

  if (cotizacionActual.length === 0) {
    // Si no hay ítems, mostramos mensaje vacío
    textoVacio.style.display = 'block';
    listaElementos.style.display = 'none';
  } else {
    textoVacio.style.display = 'none';
    listaElementos.style.display = 'block';

    // Construimos cada ítem de la lista dinámicamente
    cotizacionActual.forEach((item) => {
      const li = document.createElement('li');
      li.classList.add('cotizador__item');

      const nombreSpan = document.createElement('span');
      nombreSpan.classList.add('cotizador__item-nombre');
      nombreSpan.textContent = item.titulo;

      const precioSpan = document.createElement('span');
      precioSpan.classList.add('cotizador__item-precio');
      precioSpan.textContent = formatearPrecioCLP(item.precio);

      li.appendChild(nombreSpan);
      li.appendChild(precioSpan);
      listaElementos.appendChild(li);
    });
  }

  // Actualizamos el total formateado en pesos chilenos
  const total = calcularTotalCotizacion();
  totalElemento.textContent = formatearPrecioCLP(total);

  // Hacemos visible el panel cuando hay al menos un ítem
  const panel = document.getElementById('cotizador-panel');
  if (panel) {
    panel.classList.add('cotizador--visible');
  }
}

/**
 * Muestra un mensaje breve de feedback dentro del panel del cotizador.
 * @param {string} mensaje - Texto a mostrar al usuario
 */
function mostrarNotificacionCotizador(mensaje) {
  const notificacion = document.getElementById('cotizador-notificacion');
  if (!notificacion) return;

  notificacion.textContent = mensaje;
  notificacion.classList.add('cotizador__notificacion--activa');

  // Ocultamos la notificación después de 3 segundos
  setTimeout(() => {
    notificacion.classList.remove('cotizador__notificacion--activa');
  }, 3000);
}

/* ============================================================
   SECCIÓN 6: VALIDACIÓN DEL FORMULARIO DE CONTACTO
   ============================================================ */

/**
 * Expresión regular para validar formato de correo electrónico.
 * Verifica: usuario@dominio.ext (mínimo 2 caracteres en la extensión)
 */
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Recomendación de IA: Se centraliza la validación del email en una expresión
// regular (RegExp) porque permite verificar patrones complejos de forma declarativa
// y reutilizable, en lugar de escribir múltiples condiciones manuales con if/else
// para cada parte del correo (usuario, @, dominio, extensión).

/**
 * Valida que el nombre tenga más de 3 caracteres (sin contar espacios extremos).
 * @param {string} nombre - Valor del campo nombre
 * @returns {string|null} Mensaje de error o null si es válido
 */
function validarNombre(nombre) {
  const nombreLimpio = nombre.trim();

  if (nombreLimpio.length === 0) {
    return 'El nombre es obligatorio.';
  }

  if (nombreLimpio.length <= 3) {
    return 'El nombre debe tener más de 3 caracteres.';
  }

  return null;
}

/**
 * Valida el formato del correo electrónico usando RegExp.
 * @param {string} email - Valor del campo email
 * @returns {string|null} Mensaje de error o null si es válido
 */
function validarEmail(email) {
  const emailLimpio = email.trim();

  if (emailLimpio.length === 0) {
    return 'El correo electrónico es obligatorio.';
  }

  if (!REGEX_EMAIL.test(emailLimpio)) {
    return 'Ingresa un correo electrónico válido (ej: nombre@dominio.cl).';
  }

  return null;
}

/**
 * Valida que el mensaje no esté vacío y tenga longitud mínima.
 * @param {string} mensaje - Valor del textarea mensaje
 * @returns {string|null} Mensaje de error o null si es válido
 */
function validarMensaje(mensaje) {
  const mensajeLimpio = mensaje.trim();

  if (mensajeLimpio.length === 0) {
    return 'El mensaje es obligatorio.';
  }

  if (mensajeLimpio.length < 10) {
    return 'El mensaje debe tener al menos 10 caracteres.';
  }

  return null;
}

/**
 * Ejecuta todas las validaciones y retorna un arreglo con los errores encontrados.
 * @param {object} datos - Objeto con nombre, email y mensaje del formulario
 * @returns {string[]} Arreglo de mensajes de error (vacío si todo es válido)
 */
function validarFormularioCompleto(datos) {
  const errores = [];

  const errorNombre = validarNombre(datos.nombre);
  const errorEmail = validarEmail(datos.email);
  const errorMensaje = validarMensaje(datos.mensaje);

  // Agregamos solo los errores que existan (estructura de control)
  if (errorNombre) errores.push(errorNombre);
  if (errorEmail) errores.push(errorEmail);
  if (errorMensaje) errores.push(errorMensaje);

  return errores;
}

/**
 * Muestra mensajes de error o éxito debajo del formulario de contacto.
 * Modifica el DOM creando/actualizando el contenedor de feedback.
 * @param {string} mensaje - Texto a mostrar
 * @param {'error'|'success'} tipo - Tipo de mensaje para aplicar estilos
 */
function mostrarMensajeFormulario(mensaje, tipo) {
  const contenedorMensaje = document.getElementById('form-feedback');

  if (!contenedorMensaje) {
    console.error('No se encontró el contenedor #form-feedback');
    return;
  }

  // Limpiamos clases anteriores y aplicamos la correspondiente
  contenedorMensaje.className = 'form-feedback';
  contenedorMensaje.classList.add(`form-feedback--${tipo}`);
  contenedorMensaje.textContent = mensaje;
  contenedorMensaje.style.display = 'block';
}

/**
 * Oculta el mensaje de feedback del formulario.
 */
function ocultarMensajeFormulario() {
  const contenedorMensaje = document.getElementById('form-feedback');
  if (contenedorMensaje) {
    contenedorMensaje.style.display = 'none';
    contenedorMensaje.textContent = '';
  }
}

/**
 * Configura el evento submit del formulario de contacto.
 * Intercepta el envío, valida los campos y muestra feedback visual.
 */
function inicializarValidacionFormulario() {
  const formulario = document.querySelector('.contact__form');

  if (!formulario) {
    console.error('No se encontró el formulario de contacto');
    return;
  }

  formulario.addEventListener('submit', (evento) => {
    // Evitamos el envío real del formulario (recarga de página)
    evento.preventDefault();

    // Obtenemos los valores de los campos del DOM
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

    // Ejecutamos la validación completa
    const errores = validarFormularioCompleto({ nombre, email, mensaje });

    if (errores.length > 0) {
      // Si hay errores, los mostramos en rojo debajo del formulario
      mostrarMensajeFormulario(errores.join(' '), 'error');
    } else {
      // Si todo es válido, mostramos éxito en verde y limpiamos el formulario
      mostrarMensajeFormulario(
        '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.',
        'success'
      );
      formulario.reset();
    }
  });

  // Ocultamos el mensaje de error cuando el usuario empieza a escribir de nuevo
  const campos = formulario.querySelectorAll('input, textarea');
  campos.forEach((campo) => {
    campo.addEventListener('input', ocultarMensajeFormulario);
  });
}

/* ============================================================
   SECCIÓN 7: INICIALIZACIÓN DE LA APLICACIÓN
   ============================================================ */

/**
 * Punto de entrada: se ejecuta cuando el DOM está completamente cargado.
 * Orquesta todas las funciones de inicialización del sitio.
 */
function inicializarApp() {
  renderizarTratamientos();
  crearPanelCotizador();
  actualizarPanelCotizador();
  inicializarValidacionFormulario();
}

// Esperamos a que el HTML esté listo antes de manipular el DOM
document.addEventListener('DOMContentLoaded', inicializarApp);
