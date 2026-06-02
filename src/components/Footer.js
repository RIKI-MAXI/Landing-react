import React from 'react';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="f-logo">VAULT<span>ACCESS</span></div>
            <p className="f-desc">Cuentas premium verificadas para streaming, gaming y productividad. Entrega inmediata en Ecuador.</p>
          </div>
          <div className="f-col">
            <h4>Planes</h4>
            <ul>
              <li><a href="#planes">Plan Basico</a></li>
              <li><a href="#planes">Plan Pro</a></li>
              <li><a href="#planes">Plan Elite</a></li>
              <li><a href="#contacto">Personalizado</a></li>
            </ul>
          </div>
          <div className="f-col">
            <h4>Servicios</h4>
            <ul>
              <li><a href="#servicios">Streaming</a></li>
              <li><a href="#servicios">Musica</a></li>
              <li><a href="#servicios">Gaming</a></li>
              <li><a href="#servicios">Productividad</a></li>
            </ul>
          </div>
          <div className="f-col">
            <h4>Soporte</h4>
            <ul>
              <li><a href="#contacto">WhatsApp</a></li>
              <li><a href="#contacto">Correo</a></li>
              <li><a href="#contacto">Garantia</a></li>
              <li><a href="#contacto">Reemplazos</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} VaultAccess. Todos los derechos reservados.</span>
          <span className="f-badge">REACT</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
