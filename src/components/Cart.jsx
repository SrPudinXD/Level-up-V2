import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { carrito, cambiarCantidad, vaciarCarrito, total } = useCart();
  const nav = useNavigate();

  if (!carrito.length) return <p>El carrito está vacío 🛒</p>;

  return (
    <div className="cart-container container">
      <h1>🛍️ Mi Carrito</h1>

      {carrito.map((item) => (
        <div key={item.id} className="item-carrito card">
          <img
            src={item.img}
            alt={item.nombre}
            style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 8 }}
          />
          <div style={{ flex: 1 }}>
            <h4>{item.nombre}</h4>
            <p>
              ${item.precio} × {item.cantidad} ={" "}
              <strong>${item.precio * item.cantidad}</strong>
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => cambiarCantidad(item.id, -1)}>-</button>
              <button onClick={() => cambiarCantidad(item.id, 1)}>+</button>
              <button onClick={() => cambiarCantidad(item.id, -item.cantidad)}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      ))}

      <hr />
      <h3>Total: ${total}</h3>

      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button className="btn-ghost" onClick={vaciarCarrito}>
          🗑️ Vaciar carrito
        </button>
        <button className="btn" onClick={() => nav("/checkout")}>
          💳 Finalizar compra
        </button>
      </div>
    </div>
  );
}
