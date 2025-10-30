import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUsuario, updateUsuario } from "../../data/usuariosData";

export default function UsuarioEditar() {
  const { id } = useParams();
  const nav = useNavigate();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const data = getUsuario(id);
    if (data) setUsuario(data);
    else alert("Usuario no encontrado");
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuario((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUsuario(Number(id), usuario);
    alert("Usuario actualizado correctamente");
    nav("/admin/usuarios");
  };

  if (!usuario) return <p>Cargando...</p>;

  return (
    <div className="usuario-editar">
      <h1 style={{ color: "var(--primary-admin)" }}>✏️ Editar Usuario</h1>

      <form onSubmit={handleSubmit} className="register-form" style={{ maxWidth: 400 }}>
        <div className="form-group">
          <label>Nombre</label>
          <input
            className="input"
            name="nombre"
            value={usuario.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Correo</label>
          <input
            className="input"
            type="email"
            name="correo"
            value={usuario.correo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Rol</label>
          <select
            className="select"
            name="rol"
            value={usuario.rol}
            onChange={handleChange}
          >
            <option value="cliente">Cliente</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <button className="btn" type="submit">Guardar Cambios</button>
      </form>
    </div>
  );
}
