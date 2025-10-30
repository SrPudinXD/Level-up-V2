import React, { useEffect, useState } from "react";
import { getProductos } from "../../data/productosData";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({ productos: 0, ofertas: 0, categorias: 0 });

  useEffect(() => {
    const all = getProductos();
    const ofertas = all.filter(p => p.oferta).length;
    const categorias = new Set(all.map(p => p.categoria)).size;
    setStats({ productos: all.length, ofertas, categorias });
  }, []);

  return (
    <div className="dashboard-page">
      <h1 style={{ color: "var(--accent)" }}>📊 Panel de Administración</h1>
      <p style={{ color: "var(--muted)", marginBottom: 40 }}>
        Bienvenido al centro de control de <strong>Level-Up Gamer</strong>.
      </p>

      <div className="dashboard-grid" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "24px"
      }}>
        <div className="card" style={{ background: "var(--surface-2)", padding: 20, borderRadius: 14 }}>
          <h3 style={{ color: "var(--primary)" }}>🎮 Productos</h3>
          <p>{stats.productos}</p>
          <Link to="/admin/productos/" className="btn">Ver productos</Link>
        </div>

        <div className="card" style={{ background: "var(--surface-2)", padding: 20, borderRadius: 14 }}>
          <h3 style={{ color: "var(--accent)" }}>🏷️ Productos ofertas</h3>
          <p>{stats.ofertas}</p>
          <Link to="/admin/productos/criticos" className="btn-ghost">Gestionar ofertas</Link>
        </div>


        <div className="card" style={{ background: "var(--surface-2)", padding: 20, borderRadius: 14 }}>
          <h3 style={{ color: "var(--primary)" }}>📂 Categorías</h3>
          <p>{stats.categorias}</p>
          <Link to="/admin/categorias" className="btn">Ver categorías</Link>
        </div>
      </div>

      <div style={{ marginTop: 50 }}>
        <h2 style={{ color: "var(--accent)" }}>⚙️ Acciones rápidas</h2>
        <div className="quick-actions" style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          marginTop: 20
        }}>
          <Link to="/admin/productos/nuevo" className="btn">➕ Nuevo producto</Link>
          <Link to="/admin/usuarios" className="btn-ghost">👤 Gestionar usuarios</Link>
          <Link to="/admin/reportes" className="btn-ghost">📈 Ver reportes</Link>
        </div>
      </div>
    </div>
  );
}
