import React, { useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function PerfilAdmin() {
  const { user, logout } = useContext(AuthContext);

  if (!user || user.rol !== "admin") {
    return <p>Acceso denegado ❌</p>;
  }

  return (
    <div>
      <h1>Perfil del Administrador</h1>
      <p><strong>Nombre:</strong> {user.nombre}</p>
      <p><strong>Correo:</strong> {user.correo}</p>
      <p><strong>Rol:</strong> {user.rol}</p>
      <p><strong>Teléfono:</strong> {user.telefono || "No registrado"}</p>

      <button onClick={logout} className="btn">Cerrar sesión</button>
    </div>
  );
}
