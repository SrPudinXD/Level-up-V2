import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/checkout.css";

export default function CompraExitosa() {
  const [orden, setOrden] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("ultimaCompra");
    if (!data) return nav("/"); // si no hay compra registrada, redirigir
    const parsed = JSON.parse(data);
    parsed.id = `#${Math.floor(Math.random() * 9000000) + 1000000}`;
    setOrden(parsed);
  }, [nav]);

  if (!orden) return null;

  const total = orden.total;
  const imprimirBoleta = () => window.print();
  const enviarBoleta = () =>
    alert(`📧 Boleta enviada a ${orden.cliente.correo}`);

  return (
    <div className="compra-exitosa-container">
      <div className="compra-exitosa-card card fade-up">
        <h2 className="success-text">
          ✅ Se ha realizado la compra. <span>{orden.id}</span>
        </h2>
        <p className="order-code">
          Código orden: ORDER{Math.floor(Math.random() * 99999)}
        </p>

        <form className="form-grid">
          <h3>Información del cliente</h3>
          <div className="form-row">
            <input readOnly defaultValue={orden.cliente.nombre} />
            <input readOnly defaultValue={orden.cliente.apellidos} />
          </div>
          <div className="form-row">
            <input readOnly defaultValue={orden.cliente.correo} />
          </div>

          <h3>Dirección de entrega</h3>
          <div className="form-row">
            <input readOnly defaultValue={orden.cliente.calle} />
            <input readOnly defaultValue={orden.cliente.depto} />
          </div>
          <div className="form-row">
            <input readOnly defaultValue={orden.cliente.region} />
            <input readOnly defaultValue={orden.cliente.comuna} />
          </div>
          <textarea
            rows="2"
            readOnly
            defaultValue={orden.cliente.indicaciones}
          ></textarea>
        </form>

        <table className="table resumen-compra">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {orden.carrito.map((p, i) => (
              <tr key={i}>
                <td>{p.nombre}</td>
                <td>${p.precio.toLocaleString()}</td>
                <td>{p.cantidad}</td>
                <td>${(p.precio * p.cantidad).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="total-compra">
          <strong>Total pagado:</strong> ${total.toLocaleString()}
        </div>

        <div className="acciones-compra">
          <button className="btn-red" onClick={imprimirBoleta}>
            🧾 Imprimir boleta en PDF
          </button>
          <button className="btn-green" onClick={enviarBoleta}>
            📧 Enviar boleta por email
          </button>
        </div>

        <button className="btn" onClick={() => nav("/")}>
          🏠 Volver al inicio
        </button>
      </div>
    </div>
  );
}
