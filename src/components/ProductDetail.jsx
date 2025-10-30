import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductos } from "../data/productosData";
import { useCart } from "../context/CartContext";
import "../styles/productDetail.css"; // (opcional, si tienes CSS separado)

export default function ProductDetail() {
  const { id } = useParams();
  const producto = getProductos().find((p) => p.id === parseInt(id));
  const { agregarAlCarrito } = useCart();

  const key = `reseñas_producto_${id}`;
  const [reseñas, setReseñas] = useState(() => JSON.parse(localStorage.getItem(key)) || []);
  const [nombre, setNombre] = useState("");
  const [comentario, setComentario] = useState("");
  const [estrellas, setEstrellas] = useState(0);

  useEffect(() => {
    setReseñas(JSON.parse(localStorage.getItem(key)) || []);
  }, [id]);

  const enviarReseña = (e) => {
    e.preventDefault();
    if (!nombre || !comentario || estrellas === 0) {
      alert("Completa nombre, comentario y estrellas.");
      return;
    }
    const nueva = { nombre, comentario, estrellas };
    const arr = [...reseñas, nueva];
    localStorage.setItem(key, JSON.stringify(arr));
    setReseñas(arr);
    setNombre("");
    setComentario("");
    setEstrellas(0);
  };

  if (!producto) return <p className="container">Producto no encontrado</p>;

  const promedio = reseñas.length
    ? (reseñas.reduce((a, b) => a + b.estrellas, 0) / reseñas.length).toFixed(1)
    : null;

  return (
    <div className="container detalle-producto">
      {/* === Información del producto === */}
      <div className="detalle-card">
        <div className="detalle-img">
          <img src={producto.img} alt={producto.nombre} loading="lazy" decoding="async" />
        </div>

        <div className="detalle-info">
          <h2 className="producto-nombre">{producto.nombre}</h2>
          <p className="producto-precio">💰 Precio: ${producto.precio}</p>
          <p className="producto-desc">{producto.descripcion}</p>

          <div className="actions">
            <button className="btn" onClick={() => agregarAlCarrito(producto)}>
              🛒 Añadir al carrito
            </button>
            <Link to="/productos" className="btn-ghost">
              🔙 Volver a Productos
            </Link>
          </div>

          {/* === Video de YouTube === */}
          {producto.video && (
            <div className="detalle-video">
              <h3>🎥 Video del producto</h3>
              <div className="video-wrapper">
                <iframe
                  src={producto.video}
                  title={`Video de ${producto.nombre}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* === Sección de Reseñas === */}
      <div className="reseñas-section">
        <h3>
          🗣️ Reseñas {promedio && <small>({promedio} / 5 ⭐)</small>}
        </h3>

        <div className="lista-reseñas">
          {reseñas.length ? (
            reseñas.map((r, i) => (
              <div key={i} className="reseña card">
                <div className="reseña-header">
                  <strong>{r.nombre}</strong>
                  <span>{"⭐".repeat(r.estrellas)}</span>
                </div>
                <p>{r.comentario}</p>
              </div>
            ))
          ) : (
            <p>No hay reseñas aún. ¡Sé el primero en dejar una! 📝</p>
          )}
        </div>

        <form onSubmit={enviarReseña} className="form-reseña card">
          <h4>📝 Deja tu reseña</h4>
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            className="input"
            required
          />
          <div className="estrellas">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={n <= estrellas ? "sel" : ""}
                onClick={() => setEstrellas(n)}
              >
                ★
              </span>
            ))}
          </div>
          <textarea
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Tu reseña"
            className="textarea"
            required
          />
          <button type="submit" className="btn">Enviar reseña</button>
        </form>
      </div>
    </div>
  );
}
