let categorias = JSON.parse(localStorage.getItem("categorias")) || [
  { id: 1, nombre: "Periféricos" },
  { id: 2, nombre: "Monitores" },
  { id: 3, nombre: "Sillas Gamer" },
];

const save = () => localStorage.setItem("categorias", JSON.stringify(categorias));

export const getCategorias = () => categorias;
export const getCategoria = (id) => categorias.find((c) => c.id === Number(id));

export const addCategoria = (nueva) => {
  nueva.id = categorias.length ? categorias[categorias.length - 1].id + 1 : 1;
  categorias.push(nueva);
  save();
};

export const updateCategoria = (id, data) => {
  const i = categorias.findIndex((c) => c.id === Number(id));
  if (i >= 0) {
    categorias[i] = { ...categorias[i], ...data };
    save();
  }
};

export const deleteCategoria = (id) => {
  categorias = categorias.filter((c) => c.id !== Number(id));
  save();
};
