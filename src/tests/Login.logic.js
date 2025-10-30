// /src/tests/Login.logic.js

/**
 * Simula una autenticación básica usando un arreglo de usuarios locales.
 * Devuelve { ok: boolean, msg: string, user?: object }
 */
export function loginUser(correo, password, users = []) {
  if (!correo || !password)
    return { ok: false, msg: "Debe ingresar correo y contraseña" };

  const user = users.find(
    (u) => u.correo.toLowerCase() === correo.toLowerCase()
  );

  if (!user) return { ok: false, msg: "Usuario no encontrado" };
  if (user.password !== password)
    return { ok: false, msg: "Contraseña incorrecta" };

  return { ok: true, msg: "Inicio de sesión exitoso", user };
}

/**
 * Guarda sesión simulada en localStorage
 */
export function guardarSesion(user) {
  if (!user) return;
  localStorage.setItem("sesion", JSON.stringify(user));
}

/**
 * Obtiene sesión simulada desde localStorage
 */
export function obtenerSesion() {
  const raw = localStorage.getItem("sesion");
  return raw ? JSON.parse(raw) : null;
}

/**
 * Cierra sesión y limpia el almacenamiento
 */
export function cerrarSesion() {
  localStorage.removeItem("sesion");
  return true;
}
