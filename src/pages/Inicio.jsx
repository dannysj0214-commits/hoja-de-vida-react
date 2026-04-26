import React from 'react';

function Inicio() {
  return (
    <div className="container mt-4">
      <div className="row">
        {/* Columna de perfil */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <img 
                src="/img/DANY.jpg" 
                alt="Dany Salgado" 
                className="rounded-circle img-fluid mb-3" 
                style={{ width: '150px', height: '150px', objectFit: 'cover', border: '3px solid #0d6efd' }}
              />
              <h3>Dany Jose Salgado Guzman</h3>
              <p className="text-muted">Estudiante de Ingeniería de Software</p>
              <p className="text-muted">Técnico en Soporte</p>
              <div>
                <span className="badge bg-secondary me-1">Desarrollo Web</span>
                <span className="badge bg-secondary me-1">Apps Móviles</span>
                <span className="badge bg-secondary me-1">Bases de Datos</span>
                <span className="badge bg-secondary">Soporte Técnico</span>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Sobre Mí */}
        <div className="col-md-8 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h3>Sobre Mí</h3>
              <p>Estudiante de Ingeniería de Software en la Universidad de Cartagena, con formación técnica en Soporte Técnico y Mantenimiento de Computadores.</p>
              <hr />
              <div className="row">
                <div className="col-md-6">
                  <p><strong>Ubicación:</strong> Cereté, Córdoba</p>
                  <p><strong>Teléfono:</strong> 302 116 7098</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Email:</strong> Dannysj0214@gmail.com</p>
                  <p><strong>CC:</strong> 1.064.976.107</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tarjetas de acceso rápido */}
      <div className="row mt-2">
        <div className="col-md-4 mb-4">
          <div className="card text-center h-100 shadow-sm">
            <div className="card-body">
              <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
              <h4>Educación</h4>
              <a href="/educacion" className="btn btn-primary">Ver más</a>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center h-100 shadow-sm">
            <div className="card-body">
              <i className="fas fa-briefcase fa-3x text-primary mb-3"></i>
              <h4>Experiencia</h4>
              <a href="/experiencia" className="btn btn-primary">Ver más</a>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card text-center h-100 shadow-sm">
            <div className="card-body">
              <i className="fas fa-users fa-3x text-primary mb-3"></i>
              <h4>Referencias</h4>
              <a href="/referencias" className="btn btn-primary">Ver más</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;