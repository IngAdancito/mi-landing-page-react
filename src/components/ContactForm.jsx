import { useState } from 'react';

export const ContactForm = () => {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validaciones básicas solicitadas por el Ing.
    if (!form.nombre || !form.email.includes('@') || form.mensaje.length < 10) {
      alert("Por favor: Nombre obligatorio, Email válido y Mensaje de al menos 10 caracteres.");
      return;
    }
    setEnviado(true);
  };

  return (
    <section className="form-section">
      <h3>Contáctanos</h3>
      {enviado ? (
        <div className="success-card">¡Mensaje enviado con éxito!</div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" placeholder="Nombre completo" onChange={(e) => setForm({...form, nombre: e.target.value})} />
          <input type="email" placeholder="Correo electrónico" onChange={(e) => setForm({...form, email: e.target.value})} />
          <textarea placeholder="Cuéntanos sobre tu proyecto..." onChange={(e) => setForm({...form, mensaje: e.target.value})} />
          <button type="submit" className="btn-submit">Enviar Datos</button>
        </form>
      )}
    </section>
  );
};