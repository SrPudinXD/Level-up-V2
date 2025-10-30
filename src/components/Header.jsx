import React, { useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const { carrito } = useCart();

  // 🔹 Efecto de scroll: cambia fondo y altura al desplazarse
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector(".header");
      if (window.scrollY > 40) {
        header.classList.add("header-scrolled", "header-compact");
      } else {
        header.classList.remove("header-scrolled", "header-compact");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="container nav">
        {/* Logo a la izquierda */}
        <div className="brand">
          <Link to="/" className="brand-link">
            <img src="/img/logo1.png" alt="Level-Up" className="brand-logo" />
            <span className="brand-name">Level-Up</span>
          </Link>
        </div>

        {/* Menú principal centrado */}
        <nav className="nav-menu">
          <ul className="menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/ofertas">Ofertas</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </nav>

        {/* Usuario + carrito a la derecha */}
        <div className="user-controls">
          {user ? (
            <div className="user-info">
              <span>Hola, <strong>{user.nombre}</strong> ({user.rol})</span>
              <button className="btn-ghost" onClick={logout}>Cerrar sesión</button>
            </div>
          ) : (
            <div className="user-auth">
              <Link to="/login">Login</Link> <span>•</span> <Link to="/registro">Registro</Link>
            </div>
          )}
          <Link to="/carrito" className="cart-link">
            🛒 <span className="cart-count">{carrito.length}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
