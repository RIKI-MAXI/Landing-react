import React from 'react';

const stats = [
  { n: '15K+', l: 'Clientes activos' },
  { n: '99%',  l: 'Satisfaccion' },
  { n: '<5min', l: 'Tiempo entrega' },
  { n: '24/7',  l: 'Soporte online' },
];

function Stats() {
  return (
    <div className="stats-bar">
      <div className="stats-inner">
        {stats.map((s, i) => (
          <div className="stat-cell" key={i}>
            <div className="n">{s.n}</div>
            <div className="l">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stats;
