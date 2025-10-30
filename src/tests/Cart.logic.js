// /src/tests/Cart.logic.js

/** Obtiene el carrito desde localStorage */
export function getCarrito() {
  return JSON.parse(localStorage.getItem("carrito_levelup")) || [];
}

/** Guarda el carrito */
export function saveCarrito(carrito) {
  localStorage.setItem("carrito_levelup", JSON.stringify(carrito));
}

/** Vacía el carrito */
export function clearCarrito() {
  localStorage.removeItem("carrito_levelup");
  return [];
}

/** Agrega un producto o aumenta cantidad si ya existe */
export function addToCart(producto, cantidad = 1) {
  if (!producto?.id) return;

  const carrito = getCarrito();
  const index = carrito.findIndex((p) => p.id === producto.id);

  if (index >= 0) {
    carrito[index].cantidad += cantidad;
  } else {
    carrito.push({ ...producto, cantidad });
  }

  saveCarrito(carrito);
  return carrito;
}

/** Elimina producto del carrito */
export function removeFromCart(id) {
  const carrito = getCarrito().filter((p) => p.id !== id);
  saveCarrito(carrito);
  return carrito;
}

/** Calcula el total del carrito */
export function getTotal() {
  const carrito = getCarrito();
  return carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);
}

/** Actualiza cantidad de un producto */
export function updateCantidad(id, nuevaCantidad) {
  const carrito = getCarrito().map((p) =>
    p.id === id ? { ...p, cantidad: nuevaCantidad } : p
  );
  saveCarrito(carrito);
  return carrito;
}
