
import React from "react";
import { useNavigate } from "react-router-dom";
import { addCategoria } from "../../data/categoriasData";

export default function CategoriaNueva() {
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    addCategoria({ nombre: f.nombre.value });
    alert("✅ Categoría creada");
    nav("/admin/categorias");
  };

  return (
    <div>
      <h1>Nueva Categoría</h1>
      <form onSubmit={handleSubmit} className="form-admin">
        <label>Nombre</label>
        <input name="nombre" required />
        <button className="btn">Guardar</button>
      </form>
    </div>
  );
}
