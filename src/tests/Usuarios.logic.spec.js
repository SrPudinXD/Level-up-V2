// /src/tests/Usuarios.logic.spec.js
import {
  getUsuarios,
  saveUsuarios,
  addUsuario,
  updateUsuario,
  deleteUsuario,
  buscarUsuarios,
  getUsuario,
  getClientes,
  getAdmins,
  resetUsuarios,
} from "./Usuarios.logic";

describe("Usuarios.logic - CRUD y gestión de roles", () => {
  const admin = {
    id: 1,
    nombre: "Admin",
    correo: "admin@levelup.com",
    rol: "admin",
  };

  const cliente = {
    id: 2,
    nombre: "Álvaro Prieto",
    correo: "alvaro@duocuc.cl",
    rol: "cliente",
  };

  const otro = {
    id: 3,
    nombre: "Camila Torres",
    correo: "camila@gmail.com",
    rol: "cliente",
  };

  beforeEach(() => {
    localStorage.clear();
  });

  // 1
  it("debe devolver un array vacío si no hay usuarios", () => {
    expect(getUsuarios()).toEqual([]);
  });

  // 2
  it("debe agregar un nuevo usuario", () => {
    addUsuario(cliente);
    const data = getUsuarios();
    expect(data.length).toBe(1);
    expect(data[0].nombre).toBe("Álvaro Prieto");
  });

  // 3
  it("debe actualizar un usuario correctamente", () => {
    saveUsuarios([cliente]);
    updateUsuario(2, { nombre: "Álvaro Actualizado" });
    const updated = getUsuarios().find((u) => u.id === 2);
    expect(updated.nombre).toBe("Álvaro Actualizado");
  });

  // 4
  it("debe eliminar un usuario existente", () => {
    saveUsuarios([cliente, otro]);
    deleteUsuario(2);
    expect(getUsuarios().length).toBe(1);
    expect(getUsuarios()[0].id).toBe(3);
  });

  // 5
  it("debe buscar usuarios por nombre o correo", () => {
    saveUsuarios([admin, cliente, otro]);
    const result = buscarUsuarios("camila");
    expect(result.length).toBe(1);
    expect(result[0].correo).toContain("@gmail.com");
  });

  // 6
  it("debe obtener un usuario por ID", () => {
    saveUsuarios([cliente]);
    const found = getUsuario(2);
    expect(found.nombre).toBe("Álvaro Prieto");
  });

  // 7
  it("debe devolver null si el usuario no existe", () => {
    saveUsuarios([cliente]);
    expect(getUsuario(999)).toBeNull();
  });

  // 8
  it("debe obtener todos los usuarios con rol 'cliente'", () => {
    saveUsuarios([admin, cliente, otro]);
    const result = getClientes();
    expect(result.length).toBe(2);
  });

  // 9
  it("debe obtener todos los administradores", () => {
    saveUsuarios([admin, cliente]);
    const result = getAdmins();
    expect(result.length).toBe(1);
    expect(result[0].correo).toBe("admin@levelup.com");
  });

  // 10
  it("debe resetear los usuarios correctamente", () => {
    saveUsuarios([cliente]);
    resetUsuarios();
    expect(getUsuarios()).toEqual([]);
  });
});
