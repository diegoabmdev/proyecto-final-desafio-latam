export const required = (msg) => (v) =>
  v?.trim() ? null : msg || "Campo obligatorio";

export const minLength = (n, msg) => (v) =>
  v?.trim().length >= n ? null : msg || `Mínimo ${n} caracteres`;

export const maxLength = (n, msg) => (v) =>
  v?.trim().length <= n ? null : msg || `Máximo ${n} caracteres`;

export const isUrl = (msg) => (v) => {
  try {
    new URL(v);
    return null;
  } catch {
    return msg || "URL inválida";
  }
};

export const isPositiveNumber = (msg) => (v) =>
  Number(v) > 0 ? null : msg || "Debe ser mayor a 0";

// Ejecuta validators en orden y retorna el primer error, o null si todos pasan.
export const validate = (value, ...validators) => {
  for (const fn of validators) {
    const err = fn(value);
    if (err) return err;
  }
  return null;
};
