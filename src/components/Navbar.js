import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">VAULT<span>ACCESS</span></div>
      <div className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#planes">Planes</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto" className="nav-cta">Comprar</a>
      </div>
    </nav>
  );
}

export default Navbar;
