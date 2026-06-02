import React from 'react';
import ContactForm from './ContactForm';

function Contact() {
  return (
    <section className="contact-section" id="contacto">
      <div className="container">
        <div className="contact-inner">
          <div className="contact-left">
            <span className="sec-tag">Contacto y pedidos</span>
            <h2 className="sec-title">ADQUIERE TU<br /><span className="green">CUENTA HOY</span></h2>
            <p>Realiza tu pedido y recibe los datos de acceso en menos de 5 minutos directamente a tu correo o WhatsApp.</p>
            <div className="info-boxes">
              <div className="info-box">
                <span className="icon">📧</span>
                <div><div className="ib-label">Correo</div><div className="ib-val">ventas@vaultaccess.ec</div></div>
              </div>
              <div className="info-box">
                <span className="icon">💬</span>
                <div><div className="ib-label">WhatsApp</div><div className="ib-val">+593 99 000 1234</div></div>
              </div>
              <div className="info-box">
                <span className="icon">⚡</span>
                <div><div className="ib-label">Entrega</div><div className="ib-val">Menos de 5 minutos</div></div>
              </div>
              <div className="info-box">
                <span className="icon">🛡️</span>
                <div><div className="ib-label">Garantia</div><div className="ib-val">Reemplazo inmediato</div></div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;
