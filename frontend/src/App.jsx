import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Dueños from './pages/Duenos';
import Animales from './pages/Animales';
import Citas from './pages/Citas';
import Veterinarios from './pages/Veterinarios';

function App() {
  return (
    <Router>
      <div className="d-flex" style={{ minHeight: '100vh' }}>
        {/* Sidebar */}
        <nav className="bg-dark text-white p-3" style={{ width: '250px' }}>
          <h3 className="text-center mb-4">VetPocket</h3>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link to="/" className="nav-link text-white">🏠 Dashboard</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/duenos" className="nav-link text-white">👥 Dueños</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/animales" className="nav-link text-white">🐾 Animales</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/citas" className="nav-link text-white">📅 Citas</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/veterinarios" className="nav-link text-white">👨‍⚕️ Veterinarios</Link>
            </li>
            <hr />
            <li className="nav-item">
              <Link to="/login" className="nav-link text-warning">🔑 Login</Link>
            </li>
          </ul>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 p-4 bg-light">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/duenos" element={<Duenos />} />
            <Route path="/animales" element={<Animales />} />
            <Route path="/citas" element={<Citas />} />
            <Route path="/veterinarios" element={<Veterinarios />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
