// === CRUD SIMULADO DE ÓRDENES DE COMPRA ===

// clave para localStorage
const KEY = "ordenes_data_levelup";

// obtiene todas las órdenes guardadas
export function getOrdenes() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

// guarda todas las órdenes
function saveOrdenes(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

// agregar una nueva orden
export function addOrden(orden) {
  const list = getOrdenes();
  const nueva = {
    id: Date.now(),
    fecha: new Date().toLocaleString(),
    estado: orden.estado || "pendiente",
    total: orden.total || 0,
    cliente: orden.cliente || "Anónimo",
    productos: orden.productos || [],
  };
  list.push(nueva);
  saveOrdenes(list);
  return nueva;
}

// actualizar estado (por ejemplo, "completada" o "fallida")
export function updateOrden(id, data) {
  const list = getOrdenes().map((o) =>
    o.id === id ? { ...o, ...data } : o
  );
  saveOrdenes(list);
}

// eliminar una orden
export function deleteOrden(id) {
  const list = getOrdenes().filter((o) => o.id !== id);
  saveOrdenes(list);
}
