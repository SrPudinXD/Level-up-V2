import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getUsuarios,
  deleteUsuario,
  resetUsuarios,
} from "../../data/usuariosData";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  // 🔁 Cargar usuarios al iniciar
  useEffect(() => {
    setUsuarios(getUsuarios());
  }, []);

  // 🗑️ Eliminar usuario
  const eliminar = (id) => {
    const u = usuarios.find((x) => x.id === id);
    if (window.confirm(`¿Eliminar al usuario "${u?.nombre}"?`)) {
      deleteUsuario(id);
      setUsuarios(getUsuarios());
      alert("Usuario eliminado correctamente ✅");
    }
  };

  // ♻️ Restablecer lista (opcional, para debug o limpieza)
  const restaurar = () => {
    if (window.confirm("¿Restablecer usuarios por defecto?")) {
      resetUsuarios();
      setUsuarios(getUsuarios());
      alert("Usuarios restaurados correctamente 🧩");
    }
  };

  return (
    <div className="usuarios-page container">
      <h1 style={{ color: "var(--verde)" }}>👥 Gestión de Usuarios</h1>
      <p style={{ color: "var(--texto)", marginBottom: "10px" }}>
        Administra los usuarios registrados en la plataforma.
      </p>

      <div className="acciones-header" style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
        <Link to="/admin/usuarios/nuevo" className="btn">
          ➕ Nuevo Usuario
        </Link>
        <button className="btn-ghost" onClick={restaurar}>
          🔄 Restaurar lista
        </button>
      </div>

      {usuarios.length > 0 ? (
        <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nombre}</td>
                <td>{u.correo}</td>
                <td>{u.telefono || "-"}</td>
                <td>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "8px",
                      background: u.rol === "admin" ? "var(--azul)" : "var(--card)",
                      color: "white",
                    }}
                  >
                    {u.rol}
                  </span>
                </td>
                <td style={{ display: "flex", gap: "8px" }}>
                  <Link
                    to={`/admin/usuarios/editar/${u.id}`}
                    className="btn-ghost"
                  >
                    ✏️ Editar
                  </Link>
                  <button
                    className="btn-ghost"
                    onClick={() => eliminar(u.id)}
                  >
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ textAlign: "center", color: "var(--muted)" }}>
          No hay usuarios registrados todavía.
        </p>
      )}
    </div>
  );
}
