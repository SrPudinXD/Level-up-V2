import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrdenes, deleteOrden } from "../../data/ordenesData";

export default function Ordenes() {
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    setOrdenes(getOrdenes());
  }, []);

  const eliminar = (id) => {
    if (window.confirm("¿Eliminar esta orden?")) {
      deleteOrden(id);
      setOrdenes(getOrdenes());
    }
  };

  return (
    <div className="ordenes-page">
      <h1 style={{ color: "var(--primary)" }}>📦 Órdenes de Compra</h1>

      {ordenes.length === 0 && (
        <p style={{ textAlign: "center", color: "var(--muted)" }}>
          No hay órdenes registradas.
        </p>
      )}

      {ordenes.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ordenes.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.fecha}</td>
                <td>{o.cliente}</td>
                <td>${o.total}</td>
                <td
                  style={{
                    color: o.estado === "Completada" ? "lime" : "red",
                    fontWeight: 600,
                  }}
                >
                  {o.estado}
                </td>
                <td>
                <Link to={`/admin/ordenes/${o.id}`} className="btn-ghost">
                    👁️ Ver detalle
                </Link>
                <button className="btn-ghost" onClick={() => eliminar(o.id)}>
                    🗑️ Eliminar
                </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
