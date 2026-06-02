import React from 'react';

const services = [
  { icon: '🎬', title: 'STREAMING', desc: 'Netflix, Disney+, HBO Max, Prime Video y mas. Calidad 4K garantizada.' },
  { icon: '🎵', title: 'MUSICA', desc: 'Spotify, Apple Music, Tidal. Sin anuncios, descargas ilimitadas.' },
  { icon: '🎮', title: 'GAMING', desc: 'Xbox Game Pass, PS Plus, EA Play. Acceso a cientos de juegos.' },
  { icon: '💼', title: 'PRODUCTIVIDAD', desc: 'Microsoft 365, Adobe CC, Canva Pro. Herramientas profesionales.' },
];

function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="container">
        <span className="sec-tag">Lo que ofrecemos</span>
        <h2 className="sec-title">NUESTROS <span className="green">SERVICIOS</span></h2>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-box" key={i}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
