import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrdenes } from "../../data/ordenesData";

export default function BoletaDetalle() {
  const { id } = useParams();
  const [orden, setOrden] = useState(null);

  useEffect(() => {
    const ordenes = getOrdenes();
    const encontrada = ordenes.find((o) => o.id === Number(id));
    setOrden(encontrada || null);
  }, [id]);

  if (!orden) {
    return (
      <div className="container card" style={{ padding: 20 }}>
        <h2>⚠️ Orden no encontrada</h2>
        <Link to="/admin/ordenes" className="btn">
          ← Volver a Órdenes
        </Link>
      </div>
    );
  }

  return (
    <div className="container boleta-detalle">
      <div className="card" style={{ padding: "20px 30px" }}>
        <h1>🧾 Detalle de la Orden</h1>
        <p>
          <strong>ID:</strong> {orden.id}
        </p>
        <p>
          <strong>Fecha:</strong> {orden.fecha}
        </p>
        <p>
          <strong>Cliente:</strong> {orden.cliente}
        </p>
        <p>
          <strong>Estado:</strong>{" "}
          <span
            style={{
              color: orden.estado === "Completada" ? "limegreen" : "red",
              fontWeight: "bold",
            }}
          >
            {orden.estado}
          </span>
        </p>

        <h3 style={{ marginTop: 20 }}>🛍️ Productos comprados</h3>

        <table className="table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {orden.productos.map((p, i) => (
              <tr key={i}>
                <td>
                  <img
                    src={p.img}
                    alt={p.nombre}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 8,
                      objectFit: "cover",
                    }}
                  />
                </td>
                <td>{p.nombre}</td>
                <td>${p.precio}</td>
                <td>{p.cantidad}</td>
                <td>${p.precio * p.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 style={{ textAlign: "right", marginTop: 20 }}>
          💰 Total: ${orden.total}
        </h2>

        <div style={{ marginTop: 30 }}>
          <Link to="/admin/ordenes" className="btn">
            ← Volver a Órdenes
          </Link>
        </div>
      </div>
    </div>
  );
}
