// === CRUD SIMULADO DE PRODUCTOS ===

import { Link } from "react-router-dom";

const KEY = "productos_data_levelup";

// ✅ Productos iniciales del código (puedes editar libremente)
const defaultProductos = [
  {
    id: 1,
    nombre: "Teclado Redragon K552",
    categoria: "Periféricos",
    precio: 49990,
    descripcion: "Teclado mecánico retroiluminado con switches azules.",
    img: "/img/productos/teclado.jpg",
    video:"https://www.youtube.com/embed/VmiElI0vs58?si=EXtUTpdsCLAMfs7p",
    oferta: true,
  },
  {
    id: 2,
    nombre: "Logitech G305",
    categoria: "Periféricos",
    precio: 29990,
    descripcion: "Mouse gamer con sensor óptico de alta precisión.",
    img: "/img/productos/mouse.jpg",
    video:"https://www.youtube.com/embed/01i-8XQB89Y?si=ZqVmbghNbAymiQc3",
    oferta: false,
  },
  {
    id: 3,
    nombre: "Audífonos HyperSound",
    categoria: "Audio",
    precio: 59990,
    descripcion: "Sonido envolvente 7.1 con cancelación de ruido.",
    img: "/img/productos/hyprex.jpg",
    video:"https://www.youtube.com/embed/LqZ54ZW__FU?si=BtTDF6dWwEDA783N",
    oferta: false,
  },
  {
    id: 4,
    nombre: "Silla Gamer X-Racer",
    categoria: "Muebles",
    precio: 119990,
    descripcion: "Ergonómica, ajustable y con diseño gamer.",
    img: "/img/productos/sillagamer.jpg",
    video:"https://www.youtube.com/embed/mb7aUbmsLVY?si=gHZ1oxGVEaGVoSkT",
    oferta: true,
  },
  {
    id: 5,
    nombre: "Monitor 145Hz Curvo",
    categoria: "Pantallas",
    precio: 249990,
    descripcion: "Monitor gamer de 27 pulgadas curvo Full HD 145Hz.",
    img: "/img/productos/monitor.jpg",
    video:"https://www.youtube.com/embed/uZ9rWlG-w-w?si=4WtXLeNIJ-DTZ-FZ",
    oferta: false,
  },

  {
    id: 6,
    nombre: "PlayStation 5",
    categoria: "Consolas",
    precio: 499990,
    descripcion: "La consola de última generación de Sony con gráficos 4K.",
    img: "/img/productos/play5.jpg",
    video:"https://www.youtube.com/embed/1BU4VXofbQk?si=0NeTUucWDrlSrj6n",
    oferta: true,
  },

  {
    id: 7,
    nombre: "Catan",
    categoria: "Juegos de Mesa",
    precio: 24990,
    descripcion: "El clásico juego de estrategia y comercio.",
    img: "/img/productos/catan.jpg",
    video:"https://www.youtube.com/embed/mDgDnTV101M?si=OGXG5AN_CmhKjuvO",
    oferta: false,
  },

  {
    id: 8,
    nombre: "Control Xbox Series X",
    categoria: "accesorios",
    precio: 45990,
    descripcion: "Control inalámbrico con diseño ergonómico y compatibilidad multiplataforma.",
    img: "/img/productos/controlxbox.jpg",
    video:"https://www.youtube.com/embed/i8t5peTKSu0?si=clEY5kpO8IgSyv0N",
    oferta: true,
  },

  {
    id: 9,
    nombre: "Carcassonne",
    categoria: "Juegos de Mesa",
    precio: 29990,
    descripcion: "Juego de colocación de losetas y construcción de ciudades.",
    img: "/img/productos/carcassonne.jpg",
    video:"https://www.youtube.com/embed/8jWYANr7jf4?si=bjYsvao2NmrFwUkp",
    oferta: false,
  },

  {
    id: 10,
    nombre: "Notebook Gamer ",
    categoria: "Computación",
    precio: 1299990,
    descripcion: "Potente notebook con tarjeta gráfica dedicada para juegos exigentes.",
    img: "/img/productos/noteboock.png",
    video:"https://www.youtube.com/embed/YEpHLc-gkek?si=ff_xfmz9LH9dIZ1p",
    oferta: false,
  },

  {
    id: 11,
    nombre: "Polera Level Up",
    categoria: "Prendas",
    precio: 10990,
    descripcion: "Polera de algodón con el logo de Level Up impreso.",
    img: "/img/productos/levelup.jpg",
    video:"https://www.youtube.com/embed/Je6favoiqFM?si=OJSei7eVqOqpY1sM",
    oferta: true,
  },



];

// 🧠 Obtener todos los productos
export function getProductos() {
  const stored = JSON.parse(localStorage.getItem(KEY)) || [];

  // Buscar nuevos productos agregados desde el código
  const nuevos = defaultProductos.filter(
    (def) => !stored.some((s) => s.id === def.id)
  );

  if (nuevos.length > 0) {
    const fusion = [...stored, ...nuevos];
    localStorage.setItem(KEY, JSON.stringify(fusion));
    return fusion;
  }

  if (stored.length) return stored;

  localStorage.setItem(KEY, JSON.stringify(defaultProductos));
  return defaultProductos;
}

// ✅ Agregar nuevo producto
export function addProducto(p) {
  const list = getProductos();
  const nuevo = { ...p, id: Date.now() };
  list.push(nuevo);
  localStorage.setItem(KEY, JSON.stringify(list));
  return nuevo;
}

// ✅ Actualizar producto
export function updateProducto(id, data) {
  const list = getProductos().map((p) => (p.id === id ? { ...p, ...data } : p));
  localStorage.setItem(KEY, JSON.stringify(list));
}

// ✅ Eliminar producto
export function deleteProducto(id) {
  const list = getProductos().filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(list));
}

// ✅ Cambiar oferta
export function toggleOferta(id) {
  const list = getProductos().map((p) =>
    p.id === id ? { ...p, oferta: !p.oferta } : p
  );
  localStorage.setItem(KEY, JSON.stringify(list));
}

// ✅ Solo productos en oferta
export function getOfertas() {
  return getProductos().filter((p) => p.oferta);
}

// ✅ Obtener un producto específico por ID
export function getProducto(id) {
  const list = getProductos();
  return list.find((p) => p.id === Number(id)) || null;
}

// ✅ Reset manual (reiniciar productos base)
export function resetProductos() {
  localStorage.setItem(KEY, JSON.stringify(defaultProductos));
  console.log("✅ Productos reiniciados desde el código base.");
}
