// /src/tests/Checkout.logic.js

/** Valida los datos del formulario de checkout */
export function validateCheckoutData(data) {
  const errors = [];

  if (!data.nombre) errors.push("El nombre es obligatorio");
  if (!data.apellidos) errors.push("Los apellidos son obligatorios");
  if (!data.correo || !/^[\w.-]+@[\w.-]+\.\w+$/.test(data.correo))
    errors.push("Correo inválido");
  if (!data.calle) errors.push("La calle es obligatoria");
  if (!data.region) errors.push("Debe seleccionar una región");
  if (!data.comuna) errors.push("Debe seleccionar una comuna");

  return { ok: errors.length === 0, errors };
}

/** Simula el procesamiento del pago con 70% de éxito */
export function procesarPago() {
  return Math.random() > 0.3;
}

/** Genera una orden de compra */
export function generarOrden(carrito, datosCliente) {
  const total = carrito.reduce((s, p) => s + p.precio * p.cantidad, 0);
  return {
    id: Date.now(),
    fecha: new Date().toISOString(),
    total,
    estado: "Procesando",
    productos: carrito,
    cliente: datosCliente,
  };
}

/** Finaliza una orden como exitosa o fallida */
export function finalizarOrden(orden, exito) {
  return { ...orden, estado: exito ? "Completada" : "Fallida" };
}
