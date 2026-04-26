import React, { useState, useEffect } from 'react';
import { getExperiencias, createExperiencia, updateExperiencia, deleteExperiencia } from '../services/api';

function AdminExperiencias() {
  const [experiencias, setExperiencias] = useState([]);
  const [form, setForm] = useState({ 
    cargo: '', 
    empresa: '', 
    fechaInicio: '', 
    descripcion: '' 
  });
  const [editandoId, setEditandoId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarExperiencias();
  }, []);

  const cargarExperiencias = async () => {
    try {
      const data = await getExperiencias();
      setExperiencias(data.data || []);
    } catch (error) {
      console.error('Error al cargar:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editandoId) {
        await updateExperiencia(editandoId, form);
      } else {
        await createExperiencia(form);
      }
      setForm({ cargo: '', empresa: '', fechaInicio: '', descripcion: '' });
      setEditandoId(null);
      cargarExperiencias();
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Error al guardar: ' + error.message);
    }
  };

  const handleEdit = (exp) => {
    setForm({
      cargo: exp.cargo,
      empresa: exp.empresa,
      fechaInicio: exp.fechaInicio ? exp.fechaInicio.split('T')[0] : '',
      descripcion: exp.descripcion
    });
    setEditandoId(exp._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar esta experiencia?')) {
      try {
        await deleteExperiencia(id);
        cargarExperiencias();
      } catch (error) {
        console.error('Error al eliminar:', error);
        alert('Error al eliminar');
      }
    }
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p>Cargando experiencias...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Panel de Administración</h2>
      <p className="text-center text-muted mb-4">Aquí puedes gestionar tus experiencias profesionales (CRUD completo)</p>

      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">{editandoId ? '✏️ Editar Experiencia' : '➕ Nueva Experiencia'}</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Cargo *</label>
                <input type="text" name="cargo" className="form-control" value={form.cargo} onChange={handleChange} required />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Empresa *</label>
                <input type="text" name="empresa" className="form-control" value={form.empresa} onChange={handleChange} required />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Fecha Inicio *</label>
                <input type="date" name="fechaInicio" className="form-control" value={form.fechaInicio} onChange={handleChange} required />
              </div>
              <div className="col-md-12 mb-3">
                <label className="form-label">Descripción *</label>
                <textarea name="descripcion" className="form-control" rows="3" value={form.descripcion} onChange={handleChange} required />
              </div>
              <div className="col-md-12">
                <button type="submit" className="btn btn-primary me-2">
                  {editandoId ? 'Actualizar' : 'Guardar'}
                </button>
                {editandoId && (
                  <button type="button" className="btn btn-secondary" onClick={() => { setEditandoId(null); setForm({ cargo: '', empresa: '', fechaInicio: '', descripcion: '' }); }}>
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>

      <h4>📋 Experiencias Guardadas</h4>
      {experiencias.length === 0 ? (
        <div className="alert alert-info">No hay experiencias registradas. ¡Agrega una usando el formulario!</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Cargo</th>
                <th>Empresa</th>
                <th>Fecha Inicio</th>
                <th>Descripción</th>
                <th style={{ width: '150px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {experiencias.map((exp) => (
                <tr key={exp._id}>
                  <td>{exp.cargo}</td>
                  <td>{exp.empresa}</td>
                  <td>{exp.fechaInicio ? new Date(exp.fechaInicio).toLocaleDateString() : ''}</td>
                  <td>{exp.descripcion ? (exp.descripcion.length > 50 ? exp.descripcion.substring(0, 50) + '...' : exp.descripcion) : ''}</td>
                  <td>
                    <button className="btn btn-warning btn-sm me-1" onClick={() => handleEdit(exp)}>
                      <i className="fas fa-edit"></i> Editar
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(exp._id)}>
                      <i className="fas fa-trash"></i> Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminExperiencias;