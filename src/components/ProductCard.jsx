import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCart();

  return (
    <div className="card producto-card">
      <div className="media ratio-4x3">
        <img
          src={producto.img}
          alt={producto.nombre}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="producto-info">
        <h3 className="producto-nombre">{producto.nombre}</h3>
        <p className="producto-precio">${producto.precio}</p>

        <div className="producto-actions">
          <Link to={`/producto/${producto.id}`} className="btn">
            Ver detalle
          </Link>
          <button
            className="btn-ghost"
            onClick={() => agregarAlCarrito(producto)}
          >
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
}
