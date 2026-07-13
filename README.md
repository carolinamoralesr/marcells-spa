# Marcell's - Centro de Estética SPA

Marcell's es una Single Page Application (SPA) orientada a la experiencia del usuario en el contexto de un centro de estética moderno. La plataforma combina narrativa visual, catálogo de tratamientos, cotización interactiva y un panel de administración, ofreciendo una navegación fluida y una interfaz más escalable que la versión previa desarrollada con JavaScript vanilla.

##  Evolución de la arquitectura: del Vanilla JS a React

Esta propuesta representa un salto arquitectónico significativo respecto a la implementación inicial de la Evaluación 2. En la versión anterior, la lógica de interfaz se basaba en una manipulación imperativa del DOM, lo que implicaba actualizar manualmente cada elemento de la vista cada vez que cambiaban los datos.

Con la migración a React, la aplicación pasó a una arquitectura declarativa basada en componentes funcionales y estado reactivo. Esto permitió:

- separar la interfaz en unidades reutilizables y mantenibles;
- representar la UI de forma más predecible mediante JSX;
- reducir la complejidad del código al centralizar la lógica en componentes y hooks;
- mejorar la experiencia del usuario al integrar enrutamiento del lado del cliente con React Router DOM.

La adopción de react-router-dom eliminó la necesidad de recargar la página al navegar entre secciones y rutas, lo que optimizó la fluidez de la SPA y consolidó una experiencia más moderna, rápida y consistente.

## Cumplimiento de la rúbrica

- Elementos de React: la interfaz está construida con componentes funcionales, utilizando JSX de forma estricta y organizada. El paso de datos entre vistas y módulos se realiza mediante props, mientras que el estado y el ciclo de vida se gestionan con useState y useEffect.
- Buenas prácticas y modularidad: la aplicación se divide en componentes reutilizables como Navbar, LandingView, AdminView y Cotizador, lo que favorece la mantenibilidad, la claridad del código y la escalabilidad del proyecto.
- Operaciones CRUD en Local Storage: el panel de administración implementa de forma completa las operaciones Crear, Leer, Actualizar y Eliminar tratamientos del catálogo, persistiendo los datos de forma segura en el navegador mediante localStorage.
- Consumo de APIs (Fetch): el cotizador consume de forma asíncrona la API de mindicador.cl utilizando async/await, con manejo robusto de errores mediante try/catch y estados de carga para mejorar la experiencia del usuario.
- Integración de IA: el código incluye documentación activa que justifica decisiones arquitectónicas guiadas por IA, especialmente para prevenir errores en Local Storage y optimizar el uso de efectos en React.

## Tecnologías utilizadas

- React
- Vite
- React Router DOM
- CSS3
- Fetch API

## Instrucciones de ejecución

Sigue estos pasos para clonar y ejecutar el proyecto localmente:

1. Clona el repositorio:

```bash
git clone https://github.com/carolinamoralesr/marcells-spa.git
cd marcells-spa
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Abre la aplicación en tu navegador en la URL que indique Vite, normalmente:

```text
http://localhost:5173
```

## Notas adicionales

El proyecto está preparado para mostrar una experiencia de usuario moderna, modular y escalable, con una base sólida para futuras mejoras como autenticación, backend, integración de pagos o expansión del catálogo. 
El proyecto muestra de forma temporal un punto de vista de administrador para implementar las funcionalidades, para en la eventualidad permitir un acceso exclusivo para el administrador que no sea de acceso a todo público.
