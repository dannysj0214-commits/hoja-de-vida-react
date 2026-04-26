import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Inicio from './pages/Inicio';
import Educacion from './pages/Educacion';
import Experiencia from './pages/Experiencia';
import Referencias from './pages/Referencias';
import Contacto from './pages/Contacto';
import AdminExperiencias from './pages/AdminExperiencias';
import Login from './pages/Login';

// Componente para proteger rutas
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('adminAutenticado') === 'true';
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function App() {
  const isAdmin = localStorage.getItem('adminAutenticado') === 'true';

  const handleLogout = () => {
    localStorage.removeItem('adminAutenticado');
    window.location.href = '/';
  };

  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/">Dany Salgado</Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/educacion">Educación</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/experiencia">Experiencia</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/referencias">Referencias</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contacto">Contacto</Link>
              </li>
              
              {/* Muestra Admin o Login según si está autenticado */}
              {isAdmin ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/admin">Admin</Link>
                  </li>
                  <li className="nav-item">
                    <button 
                      onClick={handleLogout}
                      className="btn btn-outline-light btn-sm ms-2"
                      style={{ marginTop: '5px' }}
                    >
                      Cerrar Sesión
                    </button>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Admin</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/educacion" element={<Educacion />} />
        <Route path="/experiencia" element={<Experiencia />} />
        <Route path="/referencias" element={<Referencias />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        
        {/* Ruta protegida - solo accesible con contraseña */}
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminExperiencias />
          </ProtectedRoute>
        } />
      </Routes>

      <footer className="bg-primary text-white text-center p-3 mt-4">
        <p className="mb-0">2026 Dany Jose Salgado Guzman - Universidad de Cartagena</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;