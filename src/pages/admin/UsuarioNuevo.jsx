import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addUsuario } from "../../data/usuariosData";

export default function UsuarioNuevo() {
  const [form, setForm] = useState({ nombre: "", correo: "", rol: "cliente" });
  const nav = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.correo) return alert("Completa todos los campos.");
    addUsuario(form);
    nav("/admin/usuarios");
  };

  return (
    <div className="usuario-nuevo">
      <h1 style={{ color: "var(--primary)" }}>➕ Nuevo Usuario</h1>

      <form onSubmit={handleSubmit} className="register-form" style={{ maxWidth: 400 }}>
        <div className="form-group">
          <label>Nombre</label>
          <input
            name="nombre"
            className="input"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Correo</label>
          <input
            name="correo"
            type="email"
            className="input"
            value={form.correo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Rol</label>
          <select
            name="rol"
            className="select"
            value={form.rol}
            onChange={handleChange}
          >
            <option value="cliente">Cliente</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <button className="btn" type="submit">
          Guardar Usuario
        </button>
      </form>
    </div>
  );
}
