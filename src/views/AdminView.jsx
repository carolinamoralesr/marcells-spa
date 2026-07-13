import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useTreatments } from '../hooks/useTreatments';
import {
  crearTratamiento,
  actualizarTratamiento,
  eliminarTratamiento,
} from '../services/treatmentStorage';
import { formatearPrecioCLP } from '../utils/formatters';

const FORMULARIO_VACIO = {
  titulo: '',
  descripcion: '',
  icono: 'fa-solid fa-spa',
  precio: '',
};

/**
 * Vista de administración con CRUD completo sobre el catálogo de tratamientos.
 * Los cambios persisten en localStorage y se reflejan en la landing.
 */
function AdminView() {
  const { tratamientos, recargar } = useTreatments();
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [precioEdicion, setPrecioEdicion] = useState('');
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

  const mostrarMensaje = (texto, tipo = 'success') => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3500);
  };

  const manejarCambioFormulario = (evento) => {
    const { name, value } = evento.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const manejarCrear = (evento) => {
    evento.preventDefault();

    try {
      crearTratamiento({
        titulo: formulario.titulo,
        descripcion: formulario.descripcion,
        icono: formulario.icono,
        precio: formulario.precio,
      });
      setFormulario(FORMULARIO_VACIO);
      recargar();
      mostrarMensaje('Tratamiento creado exitosamente.');
    } catch (error) {
      mostrarMensaje(error.message, 'error');
    }
  };

  const iniciarEdicionPrecio = (tratamiento) => {
    setEditandoId(tratamiento.id);
    setPrecioEdicion(String(tratamiento.precio));
  };

  const guardarEdicionPrecio = (id) => {
    try {
      actualizarTratamiento(id, { precio: precioEdicion });
      setEditandoId(null);
      setPrecioEdicion('');
      recargar();
      mostrarMensaje('Precio actualizado correctamente.');
    } catch (error) {
      mostrarMensaje(error.message, 'error');
    }
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setPrecioEdicion('');
  };

  const manejarEliminar = (id, titulo) => {
    const confirmar = window.confirm(`¿Eliminar "${titulo}" del catálogo?`);

    if (!confirmar) return;

    try {
      eliminarTratamiento(id);
      recargar();
      mostrarMensaje('Tratamiento eliminado.');
    } catch (error) {
      mostrarMensaje(error.message, 'error');
    }
  };

  return (
    <>
      <Navbar />
      <main className="admin">
        <div className="container">
          <div className="admin__header">
            <div>
              <h1 className="admin__title">Panel de Administración</h1>
              <p className="admin__subtitle">
                Gestiona el catálogo de tratamientos. Los cambios se guardan en localStorage.
              </p>
            </div>
            <Link to="/" className="btn btn--outline">
              Ver sitio público
            </Link>
          </div>

          {mensaje.texto && (
            <div className={`admin__alert admin__alert--${mensaje.tipo}`} role="alert">
              {mensaje.texto}
            </div>
          )}

          {/* CREATE — Formulario de nuevo tratamiento */}
          <section className="admin__section" aria-labelledby="admin-create-title">
            <h2 className="admin__section-title" id="admin-create-title">
              Crear nuevo tratamiento
            </h2>
            <form className="admin__form" onSubmit={manejarCrear}>
              <div className="admin__form-grid">
                <div className="form-group">
                  <label htmlFor="titulo" className="form-group__label">Título</label>
                  <input
                    id="titulo"
                    name="titulo"
                    type="text"
                    className="form-group__input"
                    value={formulario.titulo}
                    onChange={manejarCambioFormulario}
                    placeholder="Ej: Ácido Hialurónico"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="icono" className="form-group__label">Clase FontAwesome</label>
                  <input
                    id="icono"
                    name="icono"
                    type="text"
                    className="form-group__input"
                    value={formulario.icono}
                    onChange={manejarCambioFormulario}
                    placeholder="fa-solid fa-droplet"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="precio" className="form-group__label">Precio (CLP)</label>
                  <input
                    id="precio"
                    name="precio"
                    type="number"
                    min="1"
                    className="form-group__input"
                    value={formulario.precio}
                    onChange={manejarCambioFormulario}
                    placeholder="120000"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="descripcion" className="form-group__label">Descripción</label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  className="form-group__textarea"
                  rows="3"
                  value={formulario.descripcion}
                  onChange={manejarCambioFormulario}
                  placeholder="Describe el tratamiento..."
                  required
                />
              </div>
              <button type="submit" className="btn">
                <i className="fa-solid fa-plus" aria-hidden="true" /> Crear tratamiento
              </button>
            </form>
          </section>

          {/* READ + UPDATE + DELETE — Tabla de tratamientos */}
          <section className="admin__section" aria-labelledby="admin-list-title">
            <h2 className="admin__section-title" id="admin-list-title">
              Catálogo actual ({tratamientos.length})
            </h2>

            <div className="admin__table-wrapper">
              <table className="admin__table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tratamiento</th>
                    <th>Descripción</th>
                    <th>Precio (CLP)</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {tratamientos.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="admin__empty">
                        No hay tratamientos registrados.
                      </td>
                    </tr>
                  ) : (
                    tratamientos.map((tratamiento) => (
                      <tr key={tratamiento.id}>
                        <td>{tratamiento.id}</td>
                        <td>
                          <span className="admin__treatment-name">
                            <i className={tratamiento.icono} aria-hidden="true" />
                            {tratamiento.titulo}
                          </span>
                        </td>
                        <td className="admin__desc-cell">{tratamiento.descripcion}</td>
                        <td>
                          {editandoId === tratamiento.id ? (
                            <div className="admin__edit-inline">
                              <input
                                type="number"
                                min="1"
                                className="form-group__input admin__input-precio"
                                value={precioEdicion}
                                onChange={(e) => setPrecioEdicion(e.target.value)}
                              />
                              <button
                                type="button"
                                className="btn admin__btn-sm"
                                onClick={() => guardarEdicionPrecio(tratamiento.id)}
                              >
                                Guardar
                              </button>
                              <button
                                type="button"
                                className="btn btn--outline admin__btn-sm"
                                onClick={cancelarEdicion}
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            formatearPrecioCLP(tratamiento.precio)
                          )}
                        </td>
                        <td>
                          <div className="admin__actions">
                            <button
                              type="button"
                              className="btn btn--outline admin__btn-sm"
                              onClick={() => iniciarEdicionPrecio(tratamiento)}
                            >
                              Editar precio
                            </button>
                            <button
                              type="button"
                              className="btn admin__btn-sm admin__btn-danger"
                              onClick={() => manejarEliminar(tratamiento.id, tratamiento.titulo)}
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AdminView;
