import React from 'react';

function Educacion() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Formación Académica</h1>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3><i className="fas fa-laptop-code text-primary"></i> Educación Superior</h3>
              <hr />
              <h4>Ingeniería de Software 5° Semestre</h4>
              <p className="text-primary fw-bold">Universidad de Cartagena - Centro tutorial Cereté</p>
              <p className="text-muted">2024 - Presente</p>
              <p>Cursando actualmente 5° semestre de la carrera de Ingeniería de Software.</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3><i className="fas fa-laptop text-primary"></i> Educación Técnica</h3>
              <hr />
              <h4>Técnico Laboral en Soporte Técnico</h4>
              <p className="text-primary fw-bold">INTECAR - Instituto de Enseñanza del Caribe</p>
              <p className="text-muted">Certificado: 9 de Julio de 2022</p>
              <p>Programa con intensidad de 840 horas. Prácticas laborales: 200 horas.</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3><i className="fas fa-school text-primary"></i> Educación Media</h3>
              <hr />
              <h4>Bachiller Académico</h4>
              <p className="text-primary fw-bold">I.E. Alfonso Spath Spath - Cereté</p>
              <p className="text-muted">Graduado: 12 de Diciembre de 2019</p>
              <p>Acta de Graduación No. 23 del 12 de Diciembre de 2019.</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3><i className="fas fa-child text-primary"></i> Educación Primaria</h3>
              <hr />
              <h4>Básica Primaria</h4>
              <p className="text-primary fw-bold">I.E. Alfonso Spath Spath - Cereté</p>
              <p className="text-muted">2009 - 2015</p>
              <p>Educación básica primaria en la misma institución.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Educacion;