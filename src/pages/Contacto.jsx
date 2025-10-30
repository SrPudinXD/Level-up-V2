import React from "react";

export default function Contacto() {
  const enviarFormulario = (e) => {
    e.preventDefault();
    alert("Formulario enviado (demo)");
  };

  return (
    <div className="container contacto-page">
      <header className="contacto-header">
        <h1>📩 Contáctanos</h1>
        <p>¿Tienes dudas o consultas? Escríbenos y te responderemos a la brevedad.</p>
      </header>

      <section className="contacto-form card">
        <form onSubmit={enviarFormulario}>
          <div className="form-group">
            <label>Nombre</label>
            <input type="text" className="input" required />
          </div>

          <div className="form-group">
            <label>Correo electrónico</label>
            <input type="email" className="input" required />
          </div>

          <div className="form-group">
            <label>Comentario</label>
            <textarea className="textarea" required />
          </div>

          <button type="submit" className="btn">Enviar mensaje</button>
        </form>
      </section>

      <section className="whatsapp-box card">
        <p>O contáctanos directamente por WhatsApp:</p>
        <a
          href="https://wa.me/56912345678?text=Hola,%20quiero%20más%20información"
          target="_blank"
          rel="noreferrer"
          className="btn-whatsapp"
        >
          💬 Chatear en WhatsApp
        </a>
      </section>
    </div>
  );
}
