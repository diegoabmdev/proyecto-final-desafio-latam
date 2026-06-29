const BASE_URL = import.meta.env.VITE_API_URL;
const DEFAULT_TIMEOUT_MS = 10_000;

// Token a nivel de módulo — AuthContext llama setAuthToken en login/logout,
// así los callers no necesitan pasar el token en cada petición.
let _authToken = null;
export const setAuthToken = (token) => {
  _authToken = token;
};

export class ApiError extends Error {
  constructor(message, status, url) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.url = url;
  }
}

async function request(
  method,
  path,
  { body, token, timeoutMs = DEFAULT_TIMEOUT_MS } = {},
) {
  const url = `${BASE_URL}${path}`;

  // AbortController permite cancelar el fetch cuando el timer expira
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const authToken = token ?? _authToken;
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (authToken) headers["Authorization"] = `Bearer ${authToken}`;

  try {
    const res = await fetch(url, {
      method,
      headers,
      signal: controller.signal,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
      const { message } = await res.json();
      throw new ApiError(message || `Error ${res.status}`, res.status, url);
    }

    // 204 No Content: DELETE exitoso, sin body
    if (res.status === 204) return null;

    return res.json();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    // AbortError lo lanza el controller cuando el timer expira
    if (err.name === "AbortError")
      throw new ApiError(
        "Tiempo de espera agotado. Intenta nuevamente.",
        0,
        url,
      );

    // cualquier otro error (sin red, CORS, etc.) se envuelve en ApiError
    throw new ApiError(
      "No se pudo conectar con el servidor. Verifica tu conexión.",
      0,
      url,
    );
  } finally {
    // Siempre cancela el timer, haya éxito o error
    clearTimeout(timer);
  }
}

export const apiGet = (path, opts) => request("GET", path, opts);
export const apiPost = (path, body, opts) =>
  request("POST", path, { ...opts, body });
export const apiPut = (path, body, opts) =>
  request("PUT", path, { ...opts, body });
export const apiDelete = (path, opts) => request("DELETE", path, opts);
