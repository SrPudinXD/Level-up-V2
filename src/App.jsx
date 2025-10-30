import React from "react";
import "./styles/modern.css";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

// === CLIENTE ===
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./components/ProductDetail";
import Blogs from "./pages/Blogs";
import Contacto from "./pages/Contacto";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import CompraExitosa from "./pages/CompraExitosa";
import CompraFallida from "./pages/CompraFallida";
import Ofertas from "./pages/Ofertas";
import ProcesandoPago from "./pages/ProcesandoPago";



// === ADMIN ===
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminOrdenes from "./pages/admin/Ordenes";
import BoletaDetalle from "./pages/admin/BoletaDetalle";
import AdminProductos from "./pages/admin/Productos";
import ProductoNuevo from "./pages/admin/ProductoNuevo";
import ProductoEditar from "./pages/admin/ProductoEditar";
import ProductosCriticos from "./pages/admin/ProductosCriticos";
import ReportesProductos from "./pages/admin/ReportesProductos";
import AdminCategorias from "./pages/admin/Categorias";
import CategoriaNueva from "./pages/admin/CategoriaNueva";
import CategoriaEditar from "./pages/admin/CategoriaEditar";
import AdminUsuarios from "./pages/admin/Usuarios";
import UsuarioNuevo from "./pages/admin/UsuarioNuevo";
import UsuarioEditar from "./pages/admin/UsuarioEditar";
import UsuarioDetalle from "./pages/admin/UsuarioDetalle";
import ReportesGlobal from "./pages/admin/ReportesGlobal";
import PerfilAdmin from "./pages/admin/PerfilAdmin";

export default function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <Routes>
          {/* === PÁGINAS CLIENTE === */}
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/compra-exitosa" element={<CompraExitosa />} />
          <Route path="/compra-fallida" element={<CompraFallida />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/procesando-pago" element={<ProcesandoPago />} />


          {/* === PANEL ADMIN === */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />

            {/* Ordenes */}
            <Route path="ordenes" element={<AdminOrdenes />} />
            <Route path="ordenes/:id" element={<BoletaDetalle />} />

            {/* Productos */}
            <Route path="productos" element={<AdminProductos />} />
            <Route path="productos/nuevo" element={<ProductoNuevo />} />
            <Route path="productos/editar/:id" element={<ProductoEditar />} />
            <Route path="productos/criticos" element={<ProductosCriticos />} />
            <Route path="productos/reportes" element={<ReportesProductos />} />
            <Route path="productos/listar" element={<Productos />} />

            {/* Categorías */}
            <Route path="categorias" element={<AdminCategorias />} />
            <Route path="categorias/nueva" element={<CategoriaNueva />} />
            <Route path="categorias/editar/:id" element={<CategoriaEditar />} />

            {/* Usuarios */}
            <Route path="usuarios" element={<AdminUsuarios />} />
            <Route path="usuarios/nuevo" element={<UsuarioNuevo />} />
            <Route path="usuarios/editar/:id" element={<UsuarioEditar />} />
            <Route path="usuarios/mostrar/:id" element={<UsuarioDetalle />} />

            {/* Otros */}
            <Route path="reportes" element={<ReportesGlobal />} />
            <Route path="perfil" element={<PerfilAdmin />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </>
  );
}
