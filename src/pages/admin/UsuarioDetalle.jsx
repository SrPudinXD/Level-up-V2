import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUsuario, getComprasPorUsuario } from "../../data/usuariosData";

export default function UsuarioDetalle() {
  const { id } = useParams();
  const [usuario, setUsuario] = useState(null);
  const [compras, setCompras] = useState([]);

  useEffect(() => {
    const u = getUsuario(id);
    if (u) {
      setUsuario(u);
      setCompras(getComprasPorUsuario(id));
    } else {
      alert("Usuario no encontrado");
    }
  }, [id]);

  if (!usuario) return <p>Cargando datos del usuario...</p>;

  return (
    <div className="usuario-detalle">
      <h1 style={{ color: "var(--accent-admin)" }}>👤 Detalle del Usuario</h1>

      <div className="card" style={{ maxWidth: 500, margin: "20px auto" }}>
        <p><strong>ID:</strong> {usuario.id}</p>
        <p><strong>Nombre:</strong> {usuario.nombre}</p>
        <p><strong>Correo:</strong> {usuario.correo}</p>
        <p><strong>Rol:</strong> {usuario.rol}</p>
      </div>

      <h2 style={{ marginTop: 30 }}>🛍️ Historial de Compras</h2>

      {compras.length ? (
        <table className="table" style={{ maxWidth: 600, margin: "0 auto" }}>
          <thead>
            <tr>
              <th>ID Compra</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {compras.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.fecha}</td>
                <td>${c.total}</td>
                <td>{c.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ textAlign: "center", color: "var(--muted-admin)" }}>
          No tiene compras registradas.
        </p>
      )}

      <div style={{ textAlign: "center", marginTop: 30 }}>
        <Link to="/admin/usuarios" className="btn-ghost">← Volver al listado</Link>
      </div>
    </div>
  );
}
