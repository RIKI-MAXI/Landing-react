import React from 'react';

const plans = [
  {
    icon: '🔵', name: 'BASICO', price: '$4.99', period: '/mes',
    features: ['1 plataforma a elegir', 'Cuenta compartida', 'Soporte por WhatsApp', 'Renovacion mensual'],
    featured: false,
  },
  {
    icon: '🟢', name: 'PRO', price: '$12.99', period: '/mes',
    features: ['5 plataformas a elegir', 'Cuenta individual', 'Soporte prioritario 24/7', 'Renovacion mensual', 'Garantia de reemplazo'],
    featured: true,
  },
  {
    icon: '🟣', name: 'ELITE', price: '$24.99', period: '/mes',
    features: ['Acceso ilimitado', 'Todas las plataformas', 'Cuenta individual VIP', 'Soporte dedicado', 'Garantia total', 'Sin cortes garantizado'],
    featured: false,
  },
];

function Plans() {
  return (
    <section className="plans-section" id="planes">
      <div className="container">
        <span className="sec-tag">Planes y precios</span>
        <h2 className="sec-title">ELIGE TU <span className="green">PLAN</span></h2>
        <p className="sec-desc">Acceso inmediato a las mejores plataformas. Precios fijos, sin sorpresas, con garantia de funcionamiento.</p>
        <div className="plans-grid">
          {plans.map((p, i) => (
            <div className={`plan-card${p.featured ? ' featured' : ''}`} key={i}>
              <span className="plan-icon">{p.icon}</span>
              <div className="plan-name">{p.name}</div>
              <div className="plan-price">{p.price}<span>{p.period}</span></div>
              <div className="plan-period">por usuario</div>
              <ul className="plan-features">
                {p.features.map((f, j) => <li key={j}>{f}</li>)}
              </ul>
              <button className="btn-plan">Adquirir plan</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Plans;
