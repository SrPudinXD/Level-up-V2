import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/checkout.css";

export default function Checkout() {
  const { carrito, total } = useCart();
  const nav = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    correo: "",
    calle: "",
    departamento: "",
    region: "",
    comuna: "",
    instrucciones: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.apellidos || !form.correo || !form.calle || !form.region || !form.comuna) {
      alert("Por favor completa todos los campos obligatorios");
      return;
    }

    if (!carrito.length) {
      alert("Tu carrito está vacío 🛒");
      return;
    }

    // ✅ Guardar toda la compra en localStorage
    const datosCompra = {
      cliente: {
        nombre: form.nombre,
        apellidos: form.apellidos,
        correo: form.correo,
        calle: form.calle,
        departamento: form.departamento,
        region: form.region,
        comuna: form.comuna,
        instrucciones: form.instrucciones,
      },
      carrito,
      total,
    };

    localStorage.setItem("ultimaCompra", JSON.stringify(datosCompra));

    // 🔁 Redirigir a pantalla de procesamiento
    nav("/procesando-pago");
  };

  if (!carrito.length)
    return (
      <div className="checkout-vacio container">
        <h2>Tu carrito está vacío 🛒</h2>
        <p>Agrega productos antes de realizar una compra.</p>
      </div>
    );

  return (
    <div className="checkout-container container">
      <h1>🧾 Carrito de compra</h1>

      {/* --- Resumen del carrito --- */}
      <div className="checkout-summary card">
        <div className="checkout-header">
          <h3>Resumen de productos</h3>
          <span className="total-box">
            Total a pagar: <strong>${total}</strong>
          </span>
        </div>

        <table className="checkout-table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {carrito.map((p) => (
              <tr key={p.id}>
                <td>
                  <img src={p.img} alt={p.nombre} />
                </td>
                <td>{p.nombre}</td>
                <td>${p.precio}</td>
                <td>{p.cantidad}</td>
                <td>${p.precio * p.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Formulario de datos --- */}
      <form onSubmit={handleSubmit} className="checkout-form card">
        <h3>Información del cliente</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Nombre*</label>
            <input name="nombre" value={form.nombre} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Apellidos*</label>
            <input name="apellidos" value={form.apellidos} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group full">
            <label>Correo electrónico*</label>
            <input type="email" name="correo" value={form.correo} onChange={handleChange} required />
          </div>
        </div>

        <h3>Dirección de envío</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Calle*</label>
            <input name="calle" value={form.calle} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Departamento (opcional)</label>
            <input name="departamento" value={form.departamento} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Región*</label>
            <select name="region" value={form.region} onChange={handleChange} required>
              <option value="">Seleccione una región</option>
              <option value="Región Metropolitana de Santiago">Región Metropolitana de Santiago</option>
              <option value="Valparaíso">Valparaíso</option>
              <option value="Biobío">Biobío</option>
            </select>
          </div>
          <div className="form-group">
            <label>Comuna*</label>
            <input name="comuna" value={form.comuna} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group full">
          <label>Indicaciones para la entrega (opcional)</label>
          <textarea name="instrucciones" value={form.instrucciones} onChange={handleChange} />
        </div>

        <button type="submit" className="btn-pagar">
          💳 Pagar ahora ${total}
        </button>
      </form>
    </div>
  );
}
