import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCategoria, updateCategoria } from "../../data/categoriasData";

export default function CategoriaEditar() {
  const { id } = useParams();
  const nav = useNavigate();
  const [categoria, setCategoria] = useState(null);

  useEffect(() => setCategoria(getCategoria(id)), [id]);

  if (!categoria) return <p>Categoría no encontrada</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    updateCategoria(id, { nombre: f.nombre.value });
    alert("✅ Categoría actualizada");
    nav("/admin/categorias");
  };

  return (
    <div>
      <h1>Editar Categoría</h1>
      <form onSubmit={handleSubmit} className="form-admin">
        <label>Nombre</label>
        <input name="nombre" defaultValue={categoria.nombre} required />
        <button className="btn">Actualizar</button>
      </form>
    </div>
  );
}
