import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingView from './views/LandingView';
import AdminView from './views/AdminView';
import ProximamenteView from './views/ProximamenteView';

/**
 * Componente raíz de la SPA.
 * Configura las dos rutas principales con react-router-dom.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingView />} />
        <Route path="/admin" element={<AdminView />} />
        <Route path="/proximamente" element={<ProximamenteView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
