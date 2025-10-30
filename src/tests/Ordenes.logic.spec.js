// /src/tests/Ordenes.logic.spec.js
import {
  getOrdenes,
  saveOrdenes,
  addOrden,
  updateOrden,
  deleteOrden,
  getOrdenesPorEstado,
  getTotalCompletadas,
  getResumenEstados,
  resetOrdenes,
} from "./Ordenes.logic";

describe("Ordenes.logic - Gestión de órdenes de compra", () => {
  const orden1 = {
    id: 1,
    fecha: "2025-10-29",
    total: 50000,
    estado: "Completada",
    cliente: { nombre: "Álvaro" },
  };

  const orden2 = {
    id: 2,
    fecha: "2025-10-30",
    total: 30000,
    estado: "Fallida",
    cliente: { nombre: "Camila" },
  };

  const orden3 = {
    id: 3,
    fecha: "2025-10-31",
    total: 20000,
    estado: "Procesando",
    cliente: { nombre: "Ignacio" },
  };

  beforeEach(() => {
    localStorage.clear();
  });

  // 1
  it("debe devolver un array vacío si no hay órdenes", () => {
    expect(getOrdenes()).toEqual([]);
  });

  // 2
  it("debe agregar una nueva orden", () => {
    addOrden(orden1);
    const data = getOrdenes();
    expect(data.length).toBe(1);
    expect(data[0].cliente.nombre).toBe("Álvaro");
  });

  // 3
  it("debe guardar y recuperar múltiples órdenes", () => {
    saveOrdenes([orden1, orden2]);
    const result = getOrdenes();
    expect(result.length).toBe(2);
  });

  // 4
  it("debe actualizar una orden existente", () => {
    saveOrdenes([orden1]);
    updateOrden(1, { estado: "Fallida" });
    const updated = getOrdenes().find((o) => o.id === 1);
    expect(updated.estado).toBe("Fallida");
  });

  // 5
  it("debe eliminar una orden correctamente", () => {
    saveOrdenes([orden1, orden2]);
    deleteOrden(1);
    expect(getOrdenes().length).toBe(1);
  });

  // 6
  it("debe filtrar órdenes por estado", () => {
    saveOrdenes([orden1, orden2, orden3]);
    const fallidas = getOrdenesPorEstado("Fallida");
    expect(fallidas.length).toBe(1);
    expect(fallidas[0].estado).toBe("Fallida");
  });

  // 7
  it("debe calcular correctamente el total de órdenes completadas", () => {
    saveOrdenes([orden1, orden2]);
    const total = getTotalCompletadas();
    expect(total).toBe(50000);
  });

  // 8
  it("debe devolver el resumen de estados correcto", () => {
    saveOrdenes([orden1, orden2, orden3]);
    const resumen = getResumenEstados();
    expect(resumen.completadas).toBe(1);
    expect(resumen.fallidas).toBe(1);
    expect(resumen.procesando).toBe(1);
  });

  // 9
  it("debe asignar un ID automático si no se especifica", () => {
    const nueva = addOrden({ total: 9999, estado: "Procesando" });
    expect(nueva.id).toBeDefined();
  });

  // 10
  it("debe resetear las órdenes correctamente", () => {
    saveOrdenes([orden1]);
    resetOrdenes();
    expect(getOrdenes()).toEqual([]);
  });
});
