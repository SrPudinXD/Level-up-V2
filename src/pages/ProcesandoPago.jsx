import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { addOrden } from "../data/ordenesData";
import "../styles/checkout.css";

export default function ProcesandoPago() {
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const nav = useNavigate();
  const { carrito, vaciarCarrito } = useCart();

  useEffect(() => {
    let current = 0;
    const duration = 5000; // 5 segundos de carga
    const step = 100 / (duration / 100);
    const interval = setInterval(() => {
      current += step;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setCompleted(true);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!completed) return;

    const timer = setTimeout(() => {
      const exito = Math.random() > 0.3; // 70% de éxito
      const estado = exito ? "Completada" : "Fallida";

      // 🧾 Guardar la orden en localStorage
      addOrden({
        estado,
        total: carrito.reduce((s, p) => s + p.precio * p.cantidad, 0),
        productos: carrito,
        cliente: "Cliente registrado",
      });

      // 🛒 Si fue exitosa, vaciar carrito
      if (exito) vaciarCarrito();

      // 🔁 Redirigir según resultado
      nav(exito ? "/compra-exitosa" : "/compra-fallida", { replace: true });
    }, 1500); // 1.5 segundos después de llenar la barra

    return () => clearTimeout(timer);
  }, [completed, nav, carrito, vaciarCarrito]);

  return (
    <div className="procesando-container">
      <div className="procesando-card fade-up">
        <div className="spinner"></div>
        <h2>Procesando tu pago...</h2>
        <p>Por favor espera un momento ⏳</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {completed && (
          <p className="procesando-final">✅ ¡Pago procesado! Redirigiendo...</p>
        )}
      </div>
    </div>
  );
}
