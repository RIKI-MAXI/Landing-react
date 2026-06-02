import React, { useState } from 'react';

function validate(fields) {
  const e = {};
  if (!fields.nombre.trim()) e.nombre = 'El nombre es obligatorio';
  else if (fields.nombre.trim().length < 3) e.nombre = 'Minimo 3 caracteres';
  if (!fields.apellido.trim()) e.apellido = 'El apellido es obligatorio';
  else if (fields.apellido.trim().length < 2) e.apellido = 'Minimo 2 caracteres';
  if (!fields.email.trim()) e.email = 'El correo es obligatorio';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = 'Correo invalido';
  if (!fields.telefono.trim()) e.telefono = 'El telefono es obligatorio';
  else if (!/^\+?[\d\s\-()]{7,15}$/.test(fields.telefono)) e.telefono = 'Numero invalido';
  if (!fields.plan) e.plan = 'Selecciona un plan';
  if (!fields.plataforma) e.plataforma = 'Indica que plataforma deseas';
  else if (fields.plataforma.trim().length < 5) e.plataforma = 'Minimo 5 caracteres';
  return e;
}

const initial = { nombre: '', apellido: '', email: '', telefono: '', plan: '', plataforma: '' };

function ContactForm() {
  const [fields, setFields] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...fields, [name]: value };
    setFields(next);
    if (touched[name]) setErrors(validate(next));
  };
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(p => ({ ...p, [name]: true }));
    setErrors(validate(fields));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const all = Object.keys(initial).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(all);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };
  const gc = (n) => `fg${touched[n] && errors[n] ? ' error' : ''}`;

  if (submitted) {
    return (
      <div className="form-panel">
        <div className="success-panel">
          <div className="s-icon">✅</div>
          <h3>PEDIDO RECIBIDO</h3>
          <p>Gracias <strong>{fields.nombre}</strong>. Te enviamos los datos de tu cuenta en menos de 5 minutos.</p>
          <button className="btn-submit" style={{ marginTop: 24, width: 'auto', padding: '14px 32px' }}
            onClick={() => { setFields(initial); setErrors({}); setTouched({}); setSubmitted(false); }}>
            NUEVO PEDIDO
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-panel">
      <div className="form-panel-title">► HACER PEDIDO</div>
      <form onSubmit={handleSubmit} noValidate>

        {/* ╔ BLOQUE 1 — NOMBRE + APELLIDO ╗ */}
        <div className="frow">
          <div className={gc('nombre')}>
            <label>Nombre *</label>
            <input name="nombre" type="text" placeholder="Juan"
              value={fields.nombre} onChange={handleChange} onBlur={handleBlur} />
            {touched.nombre && errors.nombre && <div className="err">! {errors.nombre}</div>}
          </div>
          <div className={gc('apellido')}>
            <label>Apellido *</label>
            <input name="apellido" type="text" placeholder="Perez"
              value={fields.apellido} onChange={handleChange} onBlur={handleBlur} />
            {touched.apellido && errors.apellido && <div className="err">! {errors.apellido}</div>}
          </div>
        </div>
        {/* ╝ FIN BLOQUE 1 */}

        {/* ╔ BLOQUE 2 — EMAIL + TELÉFONO ╗ */}
        <div className="frow">
          <div className={gc('email')}>
            <label>Correo *</label>
            <input name="email" type="email" placeholder="juan@ejemplo.com"
              value={fields.email} onChange={handleChange} onBlur={handleBlur} />
            {touched.email && errors.email && <div className="err">! {errors.email}</div>}
          </div>
          <div className={gc('telefono')}>
            <label>Telefono / WhatsApp *</label>
            <input name="telefono" type="tel" placeholder="+593 99 123 4567"
              value={fields.telefono} onChange={handleChange} onBlur={handleBlur} />
            {touched.telefono && errors.telefono && <div className="err">! {errors.telefono}</div>}
          </div>
        </div>
        {/* ╝ FIN BLOQUE 2 */}

        {/* ╔ BLOQUE 3 — PLAN ╗ */}
        <div className={gc('plan')}>
          <label>Plan deseado *</label>
          <select name="plan" value={fields.plan} onChange={handleChange} onBlur={handleBlur}>
            <option value="">Selecciona un plan</option>
            <option value="basico">Basico — $4.99/mes</option>
            <option value="pro">Pro — $12.99/mes</option>
            <option value="elite">Elite — $24.99/mes</option>
          </select>
          {touched.plan && errors.plan && <div className="err">! {errors.plan}</div>}
        </div>
        {/* ╝ FIN BLOQUE 3 */}

        {/* ╔ BLOQUE 4 — PLATAFORMA ╗ */}
        <div className={gc('plataforma')}>
          <label>Plataformas que deseas *</label>
          <textarea name="plataforma" rows={3}
            placeholder="Ej: Netflix 4K, Spotify Premium, Disney Plus..."
            value={fields.plataforma} onChange={handleChange} onBlur={handleBlur} />
          {touched.plataforma && errors.plataforma && <div className="err">! {errors.plataforma}</div>}
        </div>
        {/* ╝ FIN BLOQUE 4 */}

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'PROCESANDO...' : '► ENVIAR PEDIDO'}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
