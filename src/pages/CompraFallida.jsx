import React from "react";
import { Link } from "react-router-dom";

export default function CompraFallida() {
  return (
    <div className="compra-fallida container" style={{ textAlign: "center", marginTop: 40 }}>
      <h1>❌ Compra fallida</h1>
      <p>Ocurrió un problema al procesar el pago.</p>
      <p>Por favor, intenta nuevamente o utiliza otro método.</p>
      <div style={{ marginTop: 20 }}>
        <Link to="/checkout" className="btn">
          🔁 Reintentar pago
        </Link>
        <Link to="/carrito" className="btn-ghost" style={{ marginLeft: 10 }}>
          🛒 Volver al carrito
        </Link>
      </div>
    </div>
  );
}
