import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { setAuthToken } from "@/services/client";

const AuthContext = createContext(null);

// Valida estructura Y expiración del token
const isTokenValid = (t) => {
  if (!t) return false;
  try {
    const decoded = jwtDecode(t);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const t = localStorage.getItem("token");
    if (!isTokenValid(t)) {
      if (t) localStorage.removeItem("token");
      return null;
    }
    setAuthToken(t); // registra token en el cliente http antes del primer render
    return t;
  });

  const [user, setUser] = useState(() => {
    const t = localStorage.getItem("token");
    if (!isTokenValid(t)) return null;
    try {
      return jwtDecode(t);
    } catch {
      return null;
    }
  });

  const login = (tokenValue, userData) => {
    localStorage.setItem("token", tokenValue);
    setAuthToken(tokenValue);
    setToken(tokenValue);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuthToken(null);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
