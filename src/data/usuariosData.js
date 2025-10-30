// === CRUD SIMULADO DE USUARIOS ===

// Clave de almacenamiento local
const KEY = "usuarios_data_levelup";

// Usuarios iniciales simulados
const defaultUsers = [
  { id: 1, nombre: "Admin", correo: "admin@levelup.com", rol: "admin", telefono: "999999999", region: "metropolitana", comuna: "Santiago" },
  { id: 2, nombre: "Álvaro Prieto", correo: "alvaro@duocuc.cl", rol: "cliente", telefono: "987654321", region: "metropolitana", comuna: "Maipú" },
  { id: 3, nombre: "Camila Torres", correo: "camila@gmail.com", rol: "cliente", telefono: "987654320", region: "valparaiso", comuna: "Viña del Mar" }
];

/* === FUNCIONES PRINCIPALES === */

// 📦 Obtener todos los usuarios (o inicializar si no existen)
export function getUsuarios() {
  const stored = localStorage.getItem(KEY);
  if (stored) return JSON.parse(stored);

  // Si no hay usuarios, guardamos los por defecto
  localStorage.setItem(KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}

// ➕ Agregar usuario nuevo
export function addUsuario(u) {
  const list = getUsuarios();

  // Evita duplicar correos
  if (list.some(user => user.correo === u.correo)) {
    return { ok: false, msg: "Ya existe un usuario con ese correo." };
  }

  const nuevo = { ...u, id: Date.now() };
  list.push(nuevo);
  localStorage.setItem(KEY, JSON.stringify(list));

  return { ok: true, msg: "Usuario agregado correctamente." };
}

// ✏️ Actualizar usuario
export function updateUsuario(id, data) {
  const list = getUsuarios().map(u => (u.id === id ? { ...u, ...data } : u));
  localStorage.setItem(KEY, JSON.stringify(list));
  return { ok: true, msg: "Usuario actualizado correctamente." };
}

// ❌ Eliminar usuario
export function deleteUsuario(id) {
  const list = getUsuarios().filter(u => u.id !== id);
  localStorage.setItem(KEY, JSON.stringify(list));
  return { ok: true, msg: "Usuario eliminado correctamente." };
}

/* === FUNCIONES EXTRA === */

// 🔍 Obtener usuario por ID
export function getUsuario(id) {
  const list = getUsuarios();
  return list.find(u => u.id === Number(id)) || null;
}

// 🛒 Historial de compras por usuario (simulado)
export function getComprasPorUsuario(userId) {
  // Datos de ejemplo (simulados)
  const compras = [
    { id: 101, usuarioId: 2, fecha: "2025-08-22", total: 39990, estado: "Completada" },
    { id: 102, usuarioId: 2, fecha: "2025-09-05", total: 24990, estado: "Cancelada" },
    { id: 103, usuarioId: 3, fecha: "2025-09-18", total: 59990, estado: "Completada" },
  ];
  return compras.filter(c => c.usuarioId === Number(userId));
}

// 🧹 Vaciar todos los usuarios (solo debug / pruebas)
export function resetUsuarios() {
  localStorage.setItem(KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}
