import React, { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { addUsuario } from "../data/usuariosData"; // ✅ Agregamos esta importación

const comunasPorRegion = {
  metropolitana: ["Santiago", "Puente Alto", "Maipú", "Las Condes"],
  valparaiso: ["Valparaíso", "Viña del Mar", "Quilpué", "Quillota"],
  biobio: ["Concepción", "Los Ángeles", "Talcahuano", "Chillán"],
};

export default function Register() {
  const { register } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const form = e.target;

    const nuevoUsuario = {
      nombre: form.nombre.value.trim(),
      apellidos: form.apellidos.value.trim(),
      correo: form.correo.value.trim().toLowerCase(),
      password: form.password.value.trim(),
      telefono: form.telefono.value.trim(),
      region: form.region.value,
      comuna: form.comuna.value,
      rol: "cliente",
    };

    // ✅ Validación de correo (duocuc.cl, profesor.duocuc.cl y gmail.com)
    const regexCorreo = /^[\w.-]+@(duocuc\.cl|profesor\.duocuc\.cl|gmail\.com)$/;
    if (!regexCorreo.test(nuevoUsuario.correo)) {
      return alert("Por favor ingresa un correo válido (ej: usuario@duocuc.cl o usuario@gmail.com)");
    }

    // 🎉 Descuento DUOC automático
    if (nuevoUsuario.correo.endsWith("@duocuc.cl")) {
      alert("🎉 ¡Felicidades! Obtienes un 20% de descuento por ser DUOCUC.");
    }

    // ✅ Validación de teléfono
    if (!/^[0-9]{9}$/.test(nuevoUsuario.telefono)) {
      return alert("Teléfono inválido. Debe tener 9 dígitos, sin +56.");
    }

    // ✅ Registrar en AuthContext
    const res = register(nuevoUsuario);
    if (!res.ok) return alert(res.msg);

    // ✅ Guardar también en usuariosData (para que el admin lo vea)
    const resultado = addUsuario(nuevoUsuario);
    if (!resultado.ok) {
      return alert(resultado.msg); // Previene duplicados
    }

    alert("Registro exitoso ✅");
    nav("/login");
  };

  const onRegionChange = (e) => {
    const comuna = document.getElementById("comuna");
    comuna.innerHTML = "<option value=''>Seleccione una comuna</option>";
    const arr = comunasPorRegion[e.target.value] || [];
    arr.forEach((c) => (comuna.innerHTML += `<option value="${c}">${c}</option>`));
  };

  return (
    <div className="container register-page">
      <div className="register-card card">
        <h1>Registro de Usuario</h1>
        <p className="register-subtitle">
          Crea tu cuenta para acceder a ofertas exclusivas 🎮
        </p>

        <form onSubmit={submit} className="register-form">
          <div className="form-group">
            <label>Nombre</label>
            <input name="nombre" className="input" required maxLength="50" />
          </div>

          <div className="form-group">
            <label>Apellidos</label>
            <input name="apellidos" className="input" required maxLength="100" />
          </div>

          <div className="form-group">
            <label>Correo</label>
            <input name="correo" type="email" className="input" required />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              name="password"
              type="password"
              className="input"
              minLength="4"
              required
            />
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input
              name="telefono"
              pattern="[0-9]{9}"
              className="input"
              placeholder="Ej: 987654321"
              required
            />
          </div>

          <div className="form-group">
            <label>Región</label>
            <select
              name="region"
              id="region"
              onChange={onRegionChange}
              className="select"
              required
            >
              <option value="">Seleccione una región</option>
              <option value="metropolitana">Región Metropolitana</option>
              <option value="valparaiso">Valparaíso</option>
              <option value="biobio">Biobío</option>
            </select>
          </div>

          <div className="form-group">
            <label>Comuna</label>
            <select name="comuna" id="comuna" className="select" required>
              <option value="">Seleccione una comuna</option>
            </select>
          </div>

          <p className="mensaje-descuento">
            🎉 Si te registras con tu correo <strong>@duocuc.cl</strong> tendrás
            un <strong>20% de descuento</strong>.
          </p>

          <button type="submit" className="btn">
            Registrarse
          </button>
        </form>

        <p className="login-extra">
          ¿Ya tienes una cuenta? <a href="/login">Inicia sesión aquí</a>
        </p>
      </div>
    </div>
  );
}
