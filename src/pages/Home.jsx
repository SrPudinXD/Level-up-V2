import React from "react";
import { getProductos } from "../data/productosData";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const destacados = getProductos().slice(0,3);

  return (
    <div className="home">
      {/* Hero principal */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Bienvenido a <span className="highlight">Level-Up Gamer</span></h1>
          <p className="subtitle">
            Tu tienda de videojuegos y accesorios para alcanzar el siguiente nivel 🎮
          </p>
          <a href="/productos" className="btn">Explorar productos</a>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="container destacados">
        <h2>Productos destacados</h2>
        <div className="productos">
          {destacados.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
