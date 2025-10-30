// /src/tests/Checkout.logic.spec.js
import {
  validateCheckoutData,
  procesarPago,
  generarOrden,
  finalizarOrden,
} from "./Checkout.logic";

describe("Checkout.logic - Validaciones y flujo de pago", () => {
  const carrito = [
    { id: 1, nombre: "Mouse", precio: 10000, cantidad: 2 },
    { id: 2, nombre: "Teclado", precio: 20000, cantidad: 1 },
  ];

  const cliente = {
    nombre: "Álvaro",
    apellidos: "Prieto",
    correo: "alvaro@duocuc.cl",
    calle: "Av. Siempre Viva 742",
    region: "metropolitana",
    comuna: "Santiago",
  };

  // 1
  it("valida correctamente los campos obligatorios", () => {
    const res = validateCheckoutData(cliente);
    expect(res.ok).toBeTrue();
  });

  // 2
  it("detecta errores si faltan campos", () => {
    const res = validateCheckoutData({});
    expect(res.ok).toBeFalse();
    expect(res.errors.length).toBeGreaterThan(3);
  });

  // 3
  it("rechaza correos inválidos", () => {
    const res = validateCheckoutData({ ...cliente, correo: "noValido@" });
    expect(res.ok).toBeFalse();
  });

  // 4
  it("procesarPago debe devolver booleano", () => {
    const result = procesarPago();
    expect(typeof result).toBe("boolean");
  });

  // 5
  it("genera orden con total correcto", () => {
    const orden = generarOrden(carrito, cliente);
    expect(orden.total).toBe(40000);
    expect(orden.estado).toBe("Procesando");
  });

  // 6
  it("finaliza orden como completada si exito = true", () => {
    const orden = generarOrden(carrito, cliente);
    const fin = finalizarOrden(orden, true);
    expect(fin.estado).toBe("Completada");
  });

  // 7
  it("finaliza orden como fallida si exito = false", () => {
    const orden = generarOrden(carrito, cliente);
    const fin = finalizarOrden(orden, false);
    expect(fin.estado).toBe("Fallida");
  });

  // 8
  it("la orden generada debe contener productos y cliente", () => {
    const orden = generarOrden(carrito, cliente);
    expect(orden.productos.length).toBe(2);
    expect(orden.cliente.nombre).toBe("Álvaro");
  });

  // 9
  it("cada orden debe tener un id único basado en timestamp", () => {
    const o1 = generarOrden([], cliente);
    const o2 = generarOrden([], cliente);
    expect(o1.id).not.toBe(o2.id);
  });

  // 10
  it("flujo completo: validar → generar → procesar → finalizar", () => {
    const valid = validateCheckoutData(cliente);
    expect(valid.ok).toBeTrue();

    const orden = generarOrden(carrito, cliente);
    const exito = true;
    const final = finalizarOrden(orden, exito);
    expect(final.estado).toBe("Completada");
  });
});
