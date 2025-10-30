// /src/tests/Ordenes.logic.js

const KEY = "ordenes_data_levelup";

/** Obtener todas las órdenes */
export function getOrdenes() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

/** Guardar todas las órdenes */
export function saveOrdenes(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

/** Agregar nueva orden */
export function addOrden(orden) {
  const list = getOrdenes();
  const nueva = { ...orden, id: orden.id || Date.now() };
  list.push(nueva);
  saveOrdenes(list);
  return nueva;
}

/** Actualizar una orden existente */
export function updateOrden(id, data) {
  const list = getOrdenes().map((o) =>
    o.id === id ? { ...o, ...data } : o
  );
  saveOrdenes(list);
  return list;
}

/** Eliminar orden */
export function deleteOrden(id) {
  const list = getOrdenes().filter((o) => o.id !== id);
  saveOrdenes(list);
  return list;
}

/** Filtrar por estado */
export function getOrdenesPorEstado(estado) {
  return getOrdenes().filter((o) => o.estado === estado);
}

/** Calcular total de ventas completadas */
export function getTotalCompletadas() {
  return getOrdenes()
    .filter((o) => o.estado === "Completada")
    .reduce((s, o) => s + (o.total || 0), 0);
}

/** Contar órdenes por estado */
export function getResumenEstados() {
  const ordenes = getOrdenes();
  return {
    completadas: ordenes.filter((o) => o.estado === "Completada").length,
    fallidas: ordenes.filter((o) => o.estado === "Fallida").length,
    procesando: ordenes.filter((o) => o.estado === "Procesando").length,
  };
}

/** Reset manual */
export function resetOrdenes() {
  localStorage.removeItem(KEY);
}
