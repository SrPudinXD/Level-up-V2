// /src/tests/Usuarios.logic.js

const KEY = "usuarios_data_levelup_test";

/** Obtener todos los usuarios */
export function getUsuarios() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

/** Guardar usuarios */
export function saveUsuarios(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

/** Agregar usuario nuevo */
export function addUsuario(user) {
  const list = getUsuarios();
  const nuevo = { ...user, id: user.id || Date.now() };
  list.push(nuevo);
  saveUsuarios(list);
  return nuevo;
}

/** Actualizar usuario */
export function updateUsuario(id, data) {
  const list = getUsuarios().map((u) =>
    u.id === id ? { ...u, ...data } : u
  );
  saveUsuarios(list);
  return list;
}

/** Eliminar usuario */
export function deleteUsuario(id) {
  const list = getUsuarios().filter((u) => u.id !== id);
  saveUsuarios(list);
  return list;
}

/** Buscar usuario por correo o nombre */
export function buscarUsuarios(query) {
  const list = getUsuarios();
  const q = query.toLowerCase();
  return list.filter(
    (u) =>
      u.nombre.toLowerCase().includes(q) ||
      u.correo.toLowerCase().includes(q)
  );
}

/** Obtener un usuario específico */
export function getUsuario(id) {
  const list = getUsuarios();
  return list.find((u) => u.id === id) || null;
}

/** Obtener todos los clientes */
export function getClientes() {
  return getUsuarios().filter((u) => u.rol === "cliente");
}

/** Obtener todos los administradores */
export function getAdmins() {
  return getUsuarios().filter((u) => u.rol === "admin");
}

/** Reset manual */
export function resetUsuarios() {
  localStorage.removeItem(KEY);
}
