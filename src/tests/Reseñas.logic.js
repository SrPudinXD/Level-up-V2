// /src/tests/Reseñas.logic.js

/** Clave base para localStorage */
const KEY_PREFIX = "reseñas_producto_";

/** Obtener reseñas de un producto */
export function getReseñas(productoId) {
  const data = localStorage.getItem(KEY_PREFIX + productoId);
  return data ? JSON.parse(data) : [];
}

/** Agregar reseña */
export function addReseña(productoId, reseña) {
  if (!reseña.nombre || !reseña.comentario || !reseña.estrellas) {
    throw new Error("Reseña incompleta");
  }
  const lista = getReseñas(productoId);
  lista.push(reseña);
  localStorage.setItem(KEY_PREFIX + productoId, JSON.stringify(lista));
  return reseña;
}

/** Calcular promedio de estrellas */
export function getPromedio(productoId) {
  const reseñas = getReseñas(productoId);
  if (!reseñas.length) return 0;
  const total = reseñas.reduce((acc, r) => acc + r.estrellas, 0);
  return parseFloat((total / reseñas.length).toFixed(1));
}

/** Limpiar reseñas de un producto */
export function resetReseñas(productoId) {
  localStorage.removeItem(KEY_PREFIX + productoId);
}

/** Verificar si un usuario ya reseñó */
export function yaReseñado(productoId, nombre) {
  const reseñas = getReseñas(productoId);
  return reseñas.some((r) => r.nombre.toLowerCase() === nombre.toLowerCase());
}
