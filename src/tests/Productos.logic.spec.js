// /src/tests/Productos.logic.spec.js
import {
  getProductos,
  saveProductos,
  addProducto,
  updateProducto,
  deleteProducto,
  buscarProductos,
  getOfertas,
  toggleOferta,
  getProducto,
  resetProductos,
} from "./Productos.logic";

describe("Productos.logic - CRUD y ofertas de productos", () => {
  const p1 = {
    id: 1,
    nombre: "Teclado Mecánico",
    categoria: "Periféricos",
    precio: 49990,
    oferta: false,
  };

  const p2 = {
    id: 2,
    nombre: "Mouse Gamer",
    categoria: "Periféricos",
    precio: 29990,
    oferta: true,
  };

  beforeEach(() => {
    localStorage.clear();
  });

  // 1
  it("debe devolver un array vacío si no hay productos", () => {
    expect(getProductos()).toEqual([]);
  });

  // 2
  it("debe agregar un producto correctamente", () => {
    addProducto(p1);
    const data = getProductos();
    expect(data.length).toBe(1);
    expect(data[0].nombre).toBe("Teclado Mecánico");
  });

  // 3
  it("debe actualizar un producto existente", () => {
    saveProductos([p1]);
    updateProducto(1, { precio: 59990 });
    const actualizado = getProductos().find((p) => p.id === 1);
    expect(actualizado.precio).toBe(59990);
  });

  // 4
  it("debe eliminar un producto correctamente", () => {
    saveProductos([p1, p2]);
    deleteProducto(1);
    const data = getProductos();
    expect(data.length).toBe(1);
    expect(data[0].id).toBe(2);
  });

  // 5
  it("debe buscar productos por nombre o categoría", () => {
    saveProductos([p1, p2]);
    const result = buscarProductos("gamer");
    expect(result.length).toBe(1);
    expect(result[0].nombre).toContain("Mouse");
  });

  // 6
  it("debe obtener solo productos en oferta", () => {
    saveProductos([p1, p2]);
    const ofertas = getOfertas();
    expect(ofertas.length).toBe(1);
    expect(ofertas[0].oferta).toBeTrue();
  });

  // 7
  it("debe alternar el estado de oferta correctamente", () => {
    saveProductos([p1]);
    toggleOferta(1);
    const prod = getProductos().find((p) => p.id === 1);
    expect(prod.oferta).toBeTrue();
  });

  // 8
  it("debe obtener un producto específico por ID", () => {
    saveProductos([p1]);
    const prod = getProducto(1);
    expect(prod.nombre).toBe("Teclado Mecánico");
  });

  // 9
  it("debe retornar null si el producto no existe", () => {
    saveProductos([p1]);
    expect(getProducto(999)).toBeNull();
  });

  // 10
  it("debe resetear correctamente los productos", () => {
    saveProductos([p1]);
    resetProductos();
    expect(getProductos()).toEqual([]);
  });
});
