// /src/tests/Login.logic.spec.js
import {
  loginUser,
  guardarSesion,
  obtenerSesion,
  cerrarSesion,
} from "./Login.logic";

describe("Login.logic - Autenticación simulada", () => {
  const mockUsers = [
    { correo: "admin@levelup.com", password: "admin123", rol: "admin" },
    { correo: "alvaro@duocuc.cl", password: "1234", rol: "cliente" },
  ];

  beforeEach(() => {
    localStorage.clear();
  });

  // 1
  it("debe rechazar login sin correo o contraseña", () => {
    expect(loginUser("", "123", mockUsers).ok).toBeFalse();
    expect(loginUser("admin@levelup.com", "", mockUsers).ok).toBeFalse();
  });

  // 2
  it("debe rechazar login con usuario inexistente", () => {
    const res = loginUser("noexiste@duocuc.cl", "1234", mockUsers);
    expect(res.ok).toBeFalse();
    expect(res.msg).toContain("no encontrado");
  });

  // 3
  it("debe rechazar login con contraseña incorrecta", () => {
    const res = loginUser("admin@levelup.com", "wrongpass", mockUsers);
    expect(res.ok).toBeFalse();
    expect(res.msg).toContain("Contraseña incorrecta");
  });

  // 4
  it("debe aceptar login correcto", () => {
    const res = loginUser("admin@levelup.com", "admin123", mockUsers);
    expect(res.ok).toBeTrue();
    expect(res.user.rol).toBe("admin");
  });

  // 5
  it("debe ignorar mayúsculas en el correo", () => {
    const res = loginUser("ADMIN@LEVELUP.COM", "admin123", mockUsers);
    expect(res.ok).toBeTrue();
  });

  // 6
  it("debe guardar la sesión en localStorage correctamente", () => {
    const user = { correo: "test@duocuc.cl", rol: "cliente" };
    guardarSesion(user);
    const stored = JSON.parse(localStorage.getItem("sesion"));
    expect(stored.correo).toBe("test@duocuc.cl");
  });

  // 7
  it("debe obtener la sesión correctamente desde localStorage", () => {
    const user = { correo: "alvaro@duocuc.cl", rol: "cliente" };
    localStorage.setItem("sesion", JSON.stringify(user));
    const sesion = obtenerSesion();
    expect(sesion.rol).toBe("cliente");
  });

  // 8
  it("debe devolver null si no hay sesión guardada", () => {
    localStorage.removeItem("sesion");
    const sesion = obtenerSesion();
    expect(sesion).toBeNull();
  });

  // 9
  it("debe eliminar la sesión al cerrar sesión", () => {
    localStorage.setItem("sesion", JSON.stringify({ correo: "x@x.com" }));
    const res = cerrarSesion();
    expect(res).toBeTrue();
    expect(localStorage.getItem("sesion")).toBeNull();
  });

  // 10
  it("flujo completo: login válido, guardar sesión, leer, cerrar sesión", () => {
    const res = loginUser("alvaro@duocuc.cl", "1234", mockUsers);
    expect(res.ok).toBeTrue();

    guardarSesion(res.user);
    const sesion = obtenerSesion();
    expect(sesion.correo).toBe("alvaro@duocuc.cl");

    cerrarSesion();
    expect(localStorage.getItem("sesion")).toBeNull();
  });
});
