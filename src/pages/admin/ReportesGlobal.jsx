import React, { useEffect, useState } from "react";
import { getOrdenes } from "../../data/ordenesData";

export default function ReportesGlobal() {
  const [reporte, setReporte] = useState({
    totalOrdenes: 0,
    completadas: 0,
    fallidas: 0,
    totalVentas: 0,
    topProductos: [],
  });

  useEffect(() => {
    const ordenes = getOrdenes();

    const completadas = ordenes.filter((o) => o.estado === "Completada");
    const fallidas = ordenes.filter((o) => o.estado === "Fallida");

    const totalVentas = completadas.reduce((sum, o) => sum + o.total, 0);

    // Contar productos más vendidos
    const contador = {};
    completadas.forEach((orden) => {
      orden.productos.forEach((p) => {
        if (!contador[p.nombre]) contador[p.nombre] = 0;
        contador[p.nombre] += p.cantidad;
      });
    });

    const topProductos = Object.entries(contador)
      .map(([nombre, cantidad]) => ({ nombre, cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, 5);

    setReporte({
      totalOrdenes: ordenes.length,
      completadas: completadas.length,
      fallidas: fallidas.length,
      totalVentas,
      topProductos,
    });
  }, []);

  return (
    <div className="container card" style={{ padding: "30px 40px" }}>
      <h1>📊 Reporte Global</h1>
      <p style={{ color: "var(--muted)" }}>
        Estadísticas generales del sistema de ventas
      </p>

      <div className="reporte-resumen" style={{ marginTop: 20 }}>
        <div className="card mini-card">
          <h3>🧾 Total de Órdenes</h3>
          <p className="reporte-num">{reporte.totalOrdenes}</p>
        </div>
        <div className="card mini-card">
          <h3>✅ Completadas</h3>
          <p className="reporte-num" style={{ color: "limegreen" }}>
            {reporte.completadas}
          </p>
        </div>
        <div className="card mini-card">
          <h3>❌ Fallidas</h3>
          <p className="reporte-num" style={{ color: "red" }}>
            {reporte.fallidas}
          </p>
        </div>
        <div className="card mini-card">
          <h3>💰 Total Vendido</h3>
          <p className="reporte-num">${reporte.totalVentas.toLocaleString()}</p>
        </div>
      </div>

      <h2 style={{ marginTop: 40 }}>🏆 Top 5 productos más vendidos</h2>
      {reporte.topProductos.length ? (
        <table className="table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Cantidad vendida</th>
            </tr>
          </thead>
          <tbody>
            {reporte.topProductos.map((p, i) => (
              <tr key={i}>
                <td>{p.nombre}</td>
                <td>{p.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ color: "var(--muted)" }}>Aún no hay ventas registradas.</p>
      )}
    </div>
  );
}
