// /src/tests/Register.logic.spec.js
import {
  isValidEmail,
  isValidPhone,
  shouldApplyDuocDiscount,
  buildNuevoUsuario,
  validateRegisterPayload,
} from "./Register.logic";

describe("Register.logic - Validaciones de Registro", () => {
  // 1
  it("valida correos duocuc.cl como válidos", () => {
    expect(isValidEmail("alumno@duocuc.cl")).toBeTrue();
    expect(isValidEmail("Alumno@DuOcUc.Cl")).toBeTrue(); // case-insensitive
  });

  // 2
  it("valida correos profesor.duocuc.cl como válidos", () => {
    expect(isValidEmail("profe@profesor.duocuc.cl")).toBeTrue();
  });

  // 3
  it("valida correos gmail.com como válidos", () => {
    expect(isValidEmail("user@gmail.com")).toBeTrue();
  });

  // 4
  it("rechaza dominios no permitidos", () => {
    expect(isValidEmail("user@yahoo.com")).toBeFalse();
    expect(isValidEmail("otro@outlook.com")).toBeFalse();
    expect(isValidEmail("invalido@duocuc.com")).toBeFalse(); // dominio mal escrito
  });

  // 5
  it("rechaza correos vacíos o no string", () => {
    expect(isValidEmail("")).toBeFalse();
    expect(isValidEmail(null)).toBeFalse();
    expect(isValidEmail(undefined)).toBeFalse();
    expect(isValidEmail(123)).toBeFalse();
  });

  // 6
  it("valida teléfonos de 9 dígitos", () => {
    expect(isValidPhone("987654321")).toBeTrue();
    expect(isValidPhone("123456789")).toBeTrue();
  });

  // 7
  it("rechaza teléfonos con letras, espacios o longitud incorrecta", () => {
    expect(isValidPhone("98A654321")).toBeFalse();
    expect(isValidPhone(" 987654321 ")).toBeFalse(); // hay espacios
    expect(isValidPhone("7654321")).toBeFalse(); // muy corto
    expect(isValidPhone("+56987654321")).toBeFalse(); // incluye +56
  });

  // 8
  it("debe aplicar descuento para correos @duocuc.cl", () => {
    expect(shouldApplyDuocDiscount("alumno@duocuc.cl")).toBeTrue();
    expect(shouldApplyDuocDiscount("ALUMNO@DUOCUC.CL")).toBeTrue();
    expect(shouldApplyDuocDiscount("user@gmail.com")).toBeFalse();
  });

  // 9
  it("buildNuevoUsuario normaliza campos, pone rol=cliente y correo en minúsculas", () => {
    const input = {
      nombre: "  Álvaro  ",
      apellidos: "  Prieto ",
      correo: "  ALVARO@DUOCUC.CL ",
      password: "  1234 ",
      telefono: " 987654321 ",
      region: "metropolitana",
      comuna: "Santiago",
    };
    const u = buildNuevoUsuario(input);
    expect(u.nombre).toBe("Álvaro");
    expect(u.apellidos).toBe("Prieto");
    expect(u.correo).toBe("alvaro@duocuc.cl");
    expect(u.password).toBe("1234");
    expect(u.telefono).toBe("987654321");
    expect(u.region).toBe("metropolitana");
    expect(u.comuna).toBe("Santiago");
    expect(u.rol).toBe("cliente");
  });

  // 10
  it("validateRegisterPayload agrega todos los errores esperados si faltan campos o son inválidos", () => {
    const bad = {
      nombre: "",
      apellidos: "",
      correo: "user@yahoo.com",
      password: "123",
      telefono: "12345",
      region: "",
      comuna: "",
    };
    const res = validateRegisterPayload(bad);
    expect(res.ok).toBeFalse();
    // Debe haber múltiples errores
    expect(res.errors.length).toBeGreaterThan(4);
    expect(res.errors.join(" ")).toContain("Correo inválido");
    expect(res.errors.join(" ")).toContain("contraseña");
    expect(res.errors.join(" ")).toContain("Teléfono inválido");
    expect(res.errors.join(" ")).toContain("región");
    expect(res.errors.join(" ")).toContain("comuna");
  });
});
