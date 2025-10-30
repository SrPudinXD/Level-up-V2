import React, { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sesion")) || null;
    } catch {
      return null;
    }
  });

  // inicializa admin por defecto
  useEffect(() => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const existe = usuarios.some(u => u.correo === "admin@duoc.cl");
    if (!existe) {
      usuarios.push({
        correo: "admin@duoc.cl",
        password: "admin123",
        nombre: "Administrador",
        apellidos: "Sistema",
        telefono: "000000000",
        region: "N/A",
        comuna: "N/A",
        rol: "admin"
      });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      console.log("Cuenta admin creada: admin@duoc.cl / admin123");
    }
  }, []);

  const login = (correo, password) => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(u => u.correo === correo && u.password === password);
    if (!usuario) return { ok: false, msg: "Credenciales incorrectas" };
    localStorage.setItem("sesion", JSON.stringify(usuario));
    setUser(usuario);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem("sesion");
    setUser(null);
  };

  const register = (nuevoUsuario) => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    if (usuarios.some(u => u.correo === nuevoUsuario.correo)) {
      return { ok: false, msg: "Correo ya registrado" };
    }
    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
