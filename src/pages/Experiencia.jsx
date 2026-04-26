import React, { useState, useEffect } from 'react';
import { getExperiencias } from '../services/api';

function Experiencia() {
  const [experiencias, setExperiencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarExperiencias();
  }, []);

  const cargarExperiencias = async () => {
    try {
      const data = await getExperiencias();
      setExperiencias(data.data || []);
    } catch (error) {
      console.error('Error al cargar:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatearFecha = (fecha) => {
    if (!fecha) return '';
    const d = new Date(fecha);
    return d.toLocaleDateString('es-ES');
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

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger text-center">
          Error al cargar experiencias: {error}
          <br />
          <small>¿El servidor de la API está corriendo en http://localhost:3001?</small>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Experiencia Profesional</h1>

      <div className="row">
        {experiencias.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info text-center">
              No hay experiencias registradas.
            </div>
          </div>
        ) : (
          experiencias.map((exp) => (
            <div className="col-md-6 mb-4" key={exp._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h3>{exp.cargo}</h3>
                  <h5 className="text-primary">{exp.empresa}</h5>
                  <p className="text-muted">
                    <i className="far fa-calendar-alt"></i> {formatearFecha(exp.fechaInicio)} -{' '}
                    {exp.fechaFin ? formatearFecha(exp.fechaFin) : 'Actualidad'}
                  </p>
                  <p>{exp.descripcion}</p>
                  {exp.logros && exp.logros.length > 0 && (
                    <>
                      <strong><i className="fas fa-trophy"></i> Logros:</strong>
                      <ul>
                        {exp.logros.map((logro, idx) => (
                          <li key={idx}>{logro}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {exp.tecnologias && exp.tecnologias.length > 0 && (
                    <>
                      <strong><i className="fas fa-code"></i> Tecnologías:</strong>
                      <div>
                        {exp.tecnologias.map((tech, idx) => (
                          <span key={idx} className="badge bg-secondary me-1">{tech}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Experiencia;