import React, { useState } from 'react';

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
    terminos: false
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Datos enviados:', formData);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3000);
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: '',
      terminos: false
    });
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Contáctame</h1>

      <div className="row">
        <div className="col-md-5 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3>Información de Contacto</h3>
              <hr />
              <p><i className="fas fa-map-marker-alt text-primary"></i> Cereté, Córdoba</p>
              <p><i className="fas fa-phone text-primary"></i> 302 116 7098</p>
              <p><i className="fas fa-envelope text-primary"></i> Dannysj0214@gmail.com</p>
              <hr />
              <h5>Redes Sociales</h5>
              <div>
                <a href="#" className="btn btn-outline-primary btn-sm me-1"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="btn btn-outline-primary btn-sm me-1"><i className="fab fa-twitter"></i></a>
                <a href="#" className="btn btn-outline-primary btn-sm me-1"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="btn btn-outline-primary btn-sm"><i className="fab fa-github"></i></a>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-7 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3>Enviar Mensaje</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nombre completo</label>
                  <input type="text" name="nombre" className="form-control" value={formData.nombre} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Teléfono</label>
                  <input type="tel" name="telefono" className="form-control" value={formData.telefono} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Asunto</label>
                  <select name="asunto" className="form-select" value={formData.asunto} onChange={handleChange} required>
                    <option value="">Seleccione</option>
                    <option value="Propuesta laboral">Propuesta laboral</option>
                    <option value="Proyecto">Proyecto</option>
                    <option value="Consulta">Consulta</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Mensaje</label>
                  <textarea name="mensaje" className="form-control" rows="4" value={formData.mensaje} onChange={handleChange} required></textarea>
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" name="terminos" className="form-check-input" checked={formData.terminos} onChange={handleChange} required />
                  <label className="form-check-label">Acepto términos y condiciones</label>
                </div>
                <button type="submit" className="btn btn-primary">Enviar</button>
                <button type="reset" className="btn btn-secondary ms-2">Limpiar</button>
              </form>
              {enviado && <div className="alert alert-success mt-3">¡Mensaje enviado exitosamente!</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacto;