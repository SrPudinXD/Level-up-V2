import React, { useState } from "react";
import { getProductos } from "../data/productosData";
import ProductCard from "../components/ProductCard";

export default function Productos() {
  const [filtro, setFiltro] = useState("Todos");
  const all = getProductos();
  const categorias = ["Todos", ...Array.from(new Set(all.map(p=>p.categoria)))];
  const mostrar = filtro === "Todos" ? all : all.filter(p=>p.categoria === filtro);

  return (
    <div className="productos-page container">
      <header className="productos-header">
        <h1>Catálogo de productos</h1>
        <p>Explora nuestra colección de consolas, periféricos y accesorios gamer.</p>
      </header>

      <div className="filtros card">
        <label htmlFor="categoria">Filtrar por categoría:</label>
        <select
          id="categoria"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="select"
        >
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <section className="productos-lista">
        <div className="productos">
          {mostrar.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
