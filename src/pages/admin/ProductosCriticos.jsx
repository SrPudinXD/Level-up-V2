import React, { useEffect, useState } from "react";
import { getProductos } from "../../data/productosData";

export default function ProductosCriticos() {
  const [criticos, setCriticos] = useState([]);

  useEffect(() => {
    const all = getProductos();
    setCriticos(all.filter(p => p.stock <= 3));
  }, []);

  return (
    <div>
      <h1>Productos Críticos (stock ≤ 3)</h1>
      {criticos.length === 0 ? <p>✅ No hay productos críticos</p> : (
        <ul>
          {criticos.map(p => (
            <li key={p.id}>{p.nombre} — Stock: {p.stock}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
