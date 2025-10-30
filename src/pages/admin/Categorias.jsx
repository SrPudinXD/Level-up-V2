import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategorias, deleteCategoria } from "../../data/categoriasData";

export default function Categorias() {
  const [lista, setLista] = useState([]);

  useEffect(() => setLista(getCategorias()), []);

  const eliminar = (id) => {
    if (window.confirm("¿Eliminar categoría?")) {
      deleteCategoria(id);
      setLista(getCategorias());
    }
  };

  return (
    <div>
      <h1>Categorías</h1>
      <Link to="/admin/categorias/nueva" className="btn">➕ Nueva Categoría</Link>
      <table className="tabla">
        <thead><tr><th>ID</th><th>Nombre</th><th>Acciones</th></tr></thead>
        <tbody>
          {lista.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nombre}</td>
              <td>
                <Link to={`/admin/categorias/editar/${c.id}`} className="btn-ghost">Editar</Link>
                <button onClick={() => eliminar(c.id)} className="btn-ghost">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
