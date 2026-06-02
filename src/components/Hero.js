import React from 'react';

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-scanline"></div>
      <div className="hero-grid"></div>
      <div className="hero-glow"></div>
      <div className="container">
        <div className="hero-inner">
          <div>
            <div className="hero-tag fade-up d1">
              <div className="dot"></div>
              <span>Sistema Online — Entrega Inmediata</span>
            </div>
            <h1 className="fade-up d2">
              CUENTAS<br />
              <span className="green">PREMIUM</span><br />
              <span className="cyan">VERIFICADAS</span>
            </h1>
            <p className="hero-desc fade-up d3">
              Accede a las mejores plataformas digitales al mejor precio.
              Streaming, gaming, productividad y más. Entrega en menos de 5 minutos.
            </p>
            <div className="hero-btns fade-up d4">
              <a href="#planes" className="btn-green">Ver planes</a>
              <a href="#contacto" className="btn-ghost">Comprar ahora</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="terminal">
              <div className="terminal-bar">
                <div className="tb-dot tb-r"></div>
                <div className="tb-dot tb-y"></div>
                <div className="tb-dot tb-g"></div>
                <span className="terminal-title">VAULT_ACCESS.exe</span>
              </div>
              <div className="terminal-body">
                <div className="tl"><span className="prompt">$ </span><span className="cmd">vault --connect</span></div>
                <div className="tl"><span className="out">► Conectando al servidor...</span></div>
                <div className="tl"><span className="ok">✓ Conexion establecida</span></div>
                <div className="tl">&nbsp;</div>
                <div className="tl"><span className="prompt">$ </span><span className="cmd">vault --status</span></div>
                <div className="tl"><span className="ok">✓ Netflix Premium: ACTIVO</span></div>
                <div className="tl"><span className="ok">✓ Spotify Premium: ACTIVO</span></div>
                <div className="tl"><span className="ok">✓ Disney Plus: ACTIVO</span></div>
                <div className="tl"><span className="warn">● YouTube Premium: CARGANDO</span></div>
                <div className="tl">&nbsp;</div>
                <div className="tl"><span className="prompt">$ </span><span className="cmd">vault --order new</span></div>
                <div className="tl"><span className="ok">✓ Pedido #4821 confirmado</span></div>
                <div className="tl"><span className="out">► Entrega: &lt;5 minutos</span></div>
                <div className="tl"><span className="prompt">$ </span><span className="cursor"></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
