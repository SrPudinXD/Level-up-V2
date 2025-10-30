import React from "react";
import Cart from "../components/Cart";

export default function CartPage() {
  return (
    <div className="container cart-page">
      <header className="cart-header">
        <h1>🛒 Mi Carrito</h1>
        <p>Revisa los productos que añadiste antes de finalizar tu compra.</p>
      </header>

      <section className="cart-content card">
        <Cart />
      </section>
    </div>
  );
}
