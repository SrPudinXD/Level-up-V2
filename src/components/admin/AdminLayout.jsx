import React from "react";
import { Link, Outlet } from "react-router-dom";
import "../../styles/admin.css";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <h2>Panel Admin</h2>
        <nav>
          <Link to="/admin/dashboard">🏠 Inicio</Link>
          <Link to="/admin/ordenes">📜 Órdenes</Link>
          <Link to="/admin/productos/nuevo"> ➕Agregar Producto</Link>
          <Link to="/admin/productos">🧩 Productos</Link>
          <Link to="/ofertas">🏷️ Ofertas</Link>
          <Link to="/admin/categorias">📂 Categorías</Link>
          <Link to="/admin/usuarios">👤 Usuarios</Link>
          <Link to="/admin/reportes">📊 Reportes</Link>
          <Link to="/admin/perfil">⚙️ Perfil</Link>
        </nav>
      </aside>

      <main className="admin-content">
        <Outlet /> {/* 🔹 Aquí se renderizan todas las subrutas */}
      </main>
    </div>
  );
}
