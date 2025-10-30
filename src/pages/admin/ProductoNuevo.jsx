import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProducto } from "../../data/productosData";

export default function ProductoNuevo() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    categoria: "",
    precio: "",
    descripcion: "",
    img: "",
    video: "",
    oferta: false,
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    // Adaptar el link de YouTube si no viene como embed
    let videoUrl = form.video.trim();
    if (videoUrl.includes("watch?v=")) {
      videoUrl = videoUrl.replace("watch?v=", "embed/");
    }

    const nuevo = {
      ...form,
      precio: Number(form.precio),
      video: videoUrl,
    };

    addProducto(nuevo);
    alert("✅ Producto agregado correctamente");
    nav("/admin/productos/listar");
  };

  return (
    <div className="producto-form container card">
      <h1>➕ Nuevo Producto</h1>

      <form onSubmit={onSubmit}>
        <label>Nombre</label>
        <input name="nombre" value={form.nombre} onChange={onChange} required />

        <label>Categoría</label>
        <input name="categoria" value={form.categoria} onChange={onChange} required />

        <label>Precio</label>
        <input
          type="number"
          name="precio"
          value={form.precio}
          onChange={onChange}
          required
        />

        <label>Descripción</label>
        <textarea name="descripcion" value={form.descripcion} onChange={onChange} />

        <label>Imagen (ruta o URL)</label>
        <input
          name="img"
          value={form.img}
          onChange={onChange}
          placeholder="/img/productos/ejemplo.jpg"
        />

        <label>Video de YouTube (opcional)</label>
        <input
          name="video"
          value={form.video}
          onChange={onChange}
          placeholder="https://www.youtube.com/watch?v=ID_DEL_VIDEO"
        />

        <div className="form-check">
          <input
            type="checkbox"
            name="oferta"
            checked={form.oferta}
            onChange={onChange}
          />
          <label>Marcar como oferta</label>
        </div>

        <button className="btn" type="submit">
          Guardar Producto
        </button>
      </form>
    </div>
  );
}
