// /src/tests/Register.logic.js

/** Normaliza y valida correo permitido (duocuc.cl, profesor.duocuc.cl, gmail.com) */
export function isValidEmail(emailRaw) {
  if (!emailRaw || typeof emailRaw !== "string") return false;
  const email = emailRaw.trim().toLowerCase();
  const re = /^[\w.-]+@(duocuc\.cl|profesor\.duocuc\.cl|gmail\.com)$/;
  return re.test(email);
}

/** Teléfono chileno de 9 dígitos, sin +56 */
export function isValidPhone(phoneRaw) {
  if (!phoneRaw || typeof phoneRaw !== "string") return false;
  const phone = phoneRaw.trim();
  return /^[0-9]{9}$/.test(phone);
}

/** Aplica descuento automático a correos @duocuc.cl */
export function shouldApplyDuocDiscount(emailRaw) {
  if (!emailRaw) return false;
  return emailRaw.trim().toLowerCase().endsWith("@duocuc.cl");
}

/** Construye el objeto usuario desde valores de formulario (strings) */
export function buildNuevoUsuario(values) {
  const {
    nombre = "",
    apellidos = "",
    correo = "",
    password = "",
    telefono = "",
    region = "",
    comuna = "",
  } = values || {};

  return {
    nombre: nombre.trim(),
    apellidos: apellidos.trim(),
    correo: correo.trim().toLowerCase(),
    password: password.trim(),
    telefono: telefono.trim(),
    region: region,
    comuna: comuna,
    rol: "cliente",
  };
}

/**
 * Valida el payload completo del registro.
 * Devuelve { ok: boolean, errors: string[] }
 */
export function validateRegisterPayload(payload) {
  const errors = [];

  if (!payload?.nombre) errors.push("El nombre es obligatorio.");
  if (!payload?.apellidos) errors.push("Los apellidos son obligatorios.");
  if (!payload?.correo || !isValidEmail(payload.correo)) {
    errors.push("Correo inválido. Usa duocuc.cl, profesor.duocuc.cl o gmail.com.");
  }
  if (!payload?.password || payload.password.length < 4) {
    errors.push("La contraseña debe tener al menos 4 caracteres.");
  }
  if (!payload?.telefono || !isValidPhone(payload.telefono)) {
    errors.push("Teléfono inválido (9 dígitos, sin +56).");
  }
  if (!payload?.region) errors.push("Debes seleccionar una región.");
  if (!payload?.comuna) errors.push("Debes seleccionar una comuna.");

  return { ok: errors.length === 0, errors };
}
