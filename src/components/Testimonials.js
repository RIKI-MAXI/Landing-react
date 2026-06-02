import React from 'react';

const testimonials = [
  { tstars: '★★★★★', ttext: '"Compre el plan Pro y en menos de 3 minutos tenia mi cuenta de Netflix lista. Llevan 6 meses sin cortes."', tname: 'Kevin M.', trole: 'Plan Pro — 6 meses', av: 'KM', avc: 'tav1' },
  { tstars: '★★★★★', ttext: '"El soporte es increible. Tuve un problema a las 2am y en 10 minutos me lo resolvieron. 100% recomendado."', tname: 'Sofia R.', trole: 'Plan Elite — 1 año', av: 'SR', avc: 'tav2' },
  { tstars: '★★★★★', ttext: '"Precio justo, entrega rapida y cuentas que funcionan de verdad. Ya convenci a toda mi familia de comprar aqui."', tname: 'Diego P.', trole: 'Plan Basico — 8 meses', av: 'DP', avc: 'tav3' },
];

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <span className="sec-tag">Opiniones</span>
        <h2 className="sec-title">LO QUE DICEN <span className="green">NUESTROS CLIENTES</span></h2>
        <div className="tgrid">
          {testimonials.map((t, i) => (
            <div className="tcard" key={i}>
              <div className="tstars">{t.tstars}</div>
              <p className="ttext">{t.ttext}</p>
              <div className="tauthor">
                <div className={`tav ${t.avc}`}>{t.av}</div>
                <div>
                  <div className="tname">{t.tname}</div>
                  <div className="trole">{t.trole}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
