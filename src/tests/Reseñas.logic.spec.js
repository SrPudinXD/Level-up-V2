// /src/tests/Reseñas.logic.spec.js
import {
  getReseñas,
  addReseña,
  getPromedio,
  resetReseñas,
  yaReseñado,
} from "./Reseñas.logic";

describe("Reseñas.logic - Gestión de reseñas por producto", () => {
  const productoId = 101;

  const reseña1 = {
    nombre: "Álvaro",
    comentario: "Excelente producto",
    estrellas: 5,
  };

  const reseña2 = {
    nombre: "Camila",
    comentario: "Podría ser mejor",
    estrellas: 3,
  };

  beforeEach(() => {
    localStorage.clear();
  });

  // 1
  it("debe devolver un array vacío si no hay reseñas", () => {
    expect(getReseñas(productoId)).toEqual([]);
  });

  // 2
  it("debe agregar una nueva reseña correctamente", () => {
    addReseña(productoId, reseña1);
    const list = getReseñas(productoId);
    expect(list.length).toBe(1);
    expect(list[0].nombre).toBe("Álvaro");
  });

  // 3
  it("debe agregar múltiples reseñas y mantener el orden", () => {
    addReseña(productoId, reseña1);
    addReseña(productoId, reseña2);
    const list = getReseñas(productoId);
    expect(list[1].nombre).toBe("Camila");
  });

  // 4
  it("debe calcular correctamente el promedio de estrellas", () => {
    addReseña(productoId, reseña1);
    addReseña(productoId, reseña2);
    const promedio = getPromedio(productoId);
    expect(promedio).toBe(4.0);
  });

  // 5
  it("debe retornar 0 si no hay reseñas para calcular promedio", () => {
    expect(getPromedio(productoId)).toBe(0);
  });

  // 6
  it("debe detectar si un usuario ya reseñó", () => {
    addReseña(productoId, reseña1);
    const result = yaReseñado(productoId, "álvaro");
    expect(result).toBeTrue();
  });

  // 7
  it("debe retornar false si el usuario no ha reseñado", () => {
    addReseña(productoId, reseña1);
    expect(yaReseñado(productoId, "Pedro")).toBeFalse();
  });

  // 8
  it("debe lanzar error si la reseña está incompleta", () => {
    expect(() =>
      addReseña(productoId, { nombre: "Test", comentario: "", estrellas: 0 })
    ).toThrowError("Reseña incompleta");
  });

  // 9
  it("debe limpiar correctamente todas las reseñas de un producto", () => {
    addReseña(productoId, reseña1);
    resetReseñas(productoId);
    expect(getReseñas(productoId)).toEqual([]);
  });

  // 10
  it("no debe afectar las reseñas de otros productos al limpiar", () => {
    addReseña(1, reseña1);
    addReseña(2, reseña2);
    resetReseñas(1);
    expect(getReseñas(2).length).toBe(1);
  });
});
