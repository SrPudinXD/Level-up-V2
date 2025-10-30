import React, { useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();
  const res = login(correo.trim(), password.trim());
  if (!res.ok) return alert(res.msg);

  // 🔹 obtener la sesión guardada después del login
  const sesion = JSON.parse(localStorage.getItem("sesion"));

  // 🔹 redirigir según rol
  if (sesion && sesion.rol === "admin") {
    nav("/admin");
  } else {
    nav("/");
  }
};
  return (
    <div className="container login-page">
      <div className="login-card card">
        <h1>Iniciar sesión</h1>
        <p className="login-subtitle">Accede a tu cuenta para continuar</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Correo electrónico</label>
          <input
            type="email"
            className="input"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <label>Contraseña</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn">
            Ingresar
          </button>
        </form>

        <p className="login-extra">
          ¿No tienes una cuenta? <a href="/registro">Regístrate aquí</a>
        </p>
      </div>
    </div>
  );
}
