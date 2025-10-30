// /src/tests/Cart.logic.spec.js
import {
  getCarrito,
  saveCarrito,
  clearCarrito,
  addToCart,
  removeFromCart,
  getTotal,
  updateCantidad,
} from "./Cart.logic";

describe("Cart.logic - Lógica del carrito de compras", () => {
  const producto1 = { id: 1, nombre: "Mouse", precio: 10000 };
  const producto2 = { id: 2, nombre: "Teclado", precio: 20000 };

  beforeEach(() => {
    localStorage.clear();
  });

  // 1
  it("debe retornar un array vacío si no hay carrito en localStorage", () => {
    expect(getCarrito()).toEqual([]);
  });

  // 2
  it("debe guardar y obtener el carrito correctamente", () => {
    const carrito = [producto1];
    saveCarrito(carrito);
    expect(getCarrito()).toEqual(carrito);
  });

  // 3
  it("debe limpiar el carrito completamente", () => {
    saveCarrito([producto1]);
    clearCarrito();
    expect(getCarrito()).toEqual([]);
  });

  // 4
  it("debe agregar un nuevo producto al carrito", () => {
    addToCart(producto1);
    const carrito = getCarrito();
    expect(carrito.length).toBe(1);
    expect(carrito[0].id).toBe(1);
    expect(carrito[0].cantidad).toBe(1);
  });

  // 5
  it("debe incrementar la cantidad si el producto ya existe", () => {
    addToCart(producto1);
    addToCart(producto1);
    const carrito = getCarrito();
    expect(carrito[0].cantidad).toBe(2);
  });

  // 6
  it("debe eliminar un producto correctamente", () => {
    addToCart(producto1);
    addToCart(producto2);
    const nuevo = removeFromCart(1);
    expect(nuevo.length).toBe(1);
    expect(nuevo[0].id).toBe(2);
  });

  // 7
  it("debe calcular correctamente el total del carrito", () => {
    addToCart(producto1, 2); // 20000
    addToCart(producto2, 1); // 20000
    expect(getTotal()).toBe(40000);
  });

  // 8
  it("debe actualizar la cantidad de un producto existente", () => {
    addToCart(producto1, 1);
    updateCantidad(1, 5);
    const carrito = getCarrito();
    expect(carrito[0].cantidad).toBe(5);
  });

  // 9
  it("debe mantener los datos correctos tras varias operaciones", () => {
    addToCart(producto1, 2);
    addToCart(producto2, 3);
    updateCantidad(1, 4);
    const total = getTotal(); // (4×10000)+(3×20000)=100000
    expect(total).toBe(100000);
  });

  // 10
  it("debe ignorar productos sin ID al intentar agregarlos", () => {
    const result = addToCart({ nombre: "Sin ID", precio: 5000 });
    expect(result).toBeUndefined();
    expect(getCarrito().length).toBe(0);
  });
});
