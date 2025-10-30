import React, { useEffect, useState } from "react";
import { getOfertas } from "../data/productosData";
import ProductCard from "../components/ProductCard";

export default function Ofertas() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    setProductos(getOfertas());
  }, []);

  return (
    <div className="ofertas-page">
      <header className="ofertas-header" style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "var(--accent)" }}>🏷️ Ofertas Gamer</h1>
        <p style={{ color: "var(--muted)" }}>
          Aprovecha los descuentos exclusivos de esta semana. ¡Level up tu setup sin romper el bolsillo!
        </p>
      </header>

      {productos.length === 0 ? (
        <p style={{ textAlign: "center", color: "var(--muted)" }}>
          No hay productos en oferta por el momento 😢
        </p>
      ) : (
        <div
          className="grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {productos.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      )}
    </div>
  );
}
