import React from "react";

export default function Blogs() {
  const blogs = [
    {
      id: 1,
      titulo: "Próximos Eventos Gamer 2025",
      descripcion: "Descubre los torneos, lanzamientos y ferias gaming más importantes del año.",
      img: "/img/blogs/blog1.jpg",
      link: "/detalle-blog-eventos.html",
    },
    {
      id: 2,
      titulo: "Novedades en la Tienda Gamer",
      descripcion: "Actualizaciones, nuevos productos y tecnología gamer de última generación.",
      img: "/img/blogs/blog2.jpg",
      link: "/blog-novedades.html",
    },
  ];

  return (
    <div className="container blogs-page">
      <header className="blogs-header">
        <h1>📰 Nuestro Blog</h1>
        <p>Noticias, lanzamientos y novedades del mundo gamer</p>
      </header>

      <section className="blog-grid">
        {blogs.map((blog) => (
          <article key={blog.id} className="card blog-card">
            <div className="media ratio-16x9">
              <img
                src={blog.img}
                alt={blog.titulo}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="blog-content">
              <h2>{blog.titulo}</h2>
              <p>{blog.descripcion}</p>
              <a href={blog.link} className="btn">Leer más</a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
