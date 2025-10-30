// /src/tests/Productos.logic.js

const KEY = "productos_data_levelup_test";

/** Obtener todos los productos */
export function getProductos() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

/** Guardar todos los productos */
export function saveProductos(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

/** Agregar nuevo producto */
export function addProducto(producto) {
  const list = getProductos();
  const nuevo = { ...producto, id: producto.id || Date.now() };
  list.push(nuevo);
  saveProductos(list);
  return nuevo;
}

/** Actualizar producto */
export function updateProducto(id, data) {
  const list = getProductos().map((p) =>
    p.id === id ? { ...p, ...data } : p
  );
  saveProductos(list);
  return list;
}

/** Eliminar producto */
export function deleteProducto(id) {
  const list = getProductos().filter((p) => p.id !== id);
  saveProductos(list);
  return list;
}

/** Filtrar productos por texto (nombre o categoría) */
export function buscarProductos(query) {
  const list = getProductos();
  const q = query.toLowerCase();
  return list.filter(
    (p) =>
      p.nombre.toLowerCase().includes(q) ||
      p.categoria.toLowerCase().includes(q)
  );
}

/** Obtener solo productos en oferta */
export function getOfertas() {
  return getProductos().filter((p) => p.oferta === true);
}

/** Cambiar oferta */
export function toggleOferta(id) {
  const list = getProductos().map((p) =>
    p.id === id ? { ...p, oferta: !p.oferta } : p
  );
  saveProductos(list);
  return list;
}

/** Obtener un producto por ID */
export function getProducto(id) {
  const list = getProductos();
  return list.find((p) => p.id === id) || null;
}

/** Reset manual */
export function resetProductos() {
  localStorage.removeItem(KEY);
}
