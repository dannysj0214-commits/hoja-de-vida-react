import React from 'react';

function Referencias() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Referencias</h1>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3><i className="fas fa-users text-primary"></i> Referencias Personales</h3>
              <hr />
              <h5>Jose Felipe Petro Urango</h5>
              <p className="text-primary">Ingeniero Electrónico</p>
              <p><i className="fas fa-phone text-primary"></i> 322 880 5066</p>
              <h5 className="mt-3">Gloria Esther Hernandez</h5>
              <p className="text-primary">Técnico en Eventos</p>
              <p><i className="fas fa-phone text-primary"></i> 312 684 1992</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3><i className="fas fa-heart text-primary"></i> Referencias Familiares</h3>
              <hr />
              <h5>Mirleth Salgado Guzman</h5>
              <p className="text-primary">Auxiliar de Farmacia</p>
              <p><i className="fas fa-phone text-primary"></i> 320 562 3721</p>
              <h5 className="mt-3">Rosmira Guzman Urango</h5>
              <p className="text-primary">Ama de casa</p>
              <p><i className="fas fa-phone text-primary"></i> 312 428 3828</p>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <p className="mb-0">Certifico que la información es veraz</p>
              <p className="fw-bold mt-2">Dany Jose Salgado Guzman</p>
              <p>CC 1.064.976.107</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Referencias;