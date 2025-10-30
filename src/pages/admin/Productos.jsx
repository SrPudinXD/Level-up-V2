import React, { useEffect, useState } from "react";
import { getProductos, deleteProducto, toggleOferta, resetProductos } from "../../data/productosData";
import { Link } from "react-router-dom";

export default function Productos() {
  const [productos, setProductos] = useState([]);

  const cargarProductos = () => {
    const lista = getProductos();
    setProductos(lista);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const eliminar = (id) => {
    if (window.confirm("¿Eliminar producto definitivamente?")) {
      deleteProducto(id);
      cargarProductos();
    }
  };

  const reiniciarCatalogo = () => {
    if (window.confirm("¿Seguro que deseas reiniciar el catálogo base? Se perderán los productos agregados manualmente.")) {
      resetProductos();
      setTimeout(() => {
        cargarProductos();
        alert("✅ Catálogo base restaurado correctamente");
      }, 300);
    }
  };

  return (
    <div className="productos-admin">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>🧩 Gestión de Productos</h1>
        <button onClick={reiniciarCatalogo} className="btn btn-ghost">
          🔄 Reiniciar catálogo base
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Oferta</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>
                <img src={p.img} alt={p.nombre} width="70" style={{ borderRadius: "8px" }} />
              </td>
              <td>{p.nombre}</td>
              <td>{p.categoria}</td>
              <td>${p.precio}</td>
              <td>{p.oferta ? "✅ Sí" : "❌ No"}</td>
              <td>
                <button onClick={() => eliminar(p.id)} className="btn-accion eliminar">
                  🗑️ Eliminar
                </button>
                <Link to={`/admin/productos/editar/${p.id}`} className="btn-accion editar">
                  ✏️ Editar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!productos.length && (
        <p style={{ textAlign: "center", marginTop: 20, color: "var(--muted)" }}>
          No hay productos registrados.
        </p>
      )}
    </div>
  );
}
