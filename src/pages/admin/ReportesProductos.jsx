import React, { useEffect, useState } from "react";
import { getProductos } from "../../data/productosData";

export default function ReportesProductos() {
  const [lista, setLista] = useState([]);

  useEffect(() => setLista(getProductos()), []);

  const totalStock = lista.reduce((a, b) => a + b.stock, 0);
  const totalValor = lista.reduce((a, b) => a + b.precio * b.stock, 0);
  const ofertas = lista.filter(p => p.oferta).length;

  return (
    <div>
      <h1>📈 Reporte de Productos</h1>
      <p><strong>Total productos:</strong> {lista.length}</p>
      <p><strong>Total en stock:</strong> {totalStock}</p>
      <p><strong>Productos en oferta:</strong> {ofertas}</p>
      <p><strong>Valor total en inventario:</strong> ${totalValor.toLocaleString()}</p>
    </div>
  );
}
