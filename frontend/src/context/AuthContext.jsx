import { createContext, useContext, useState } from 'react';
import * as authService from '../services/authService.js';

const AuthContext = createContext(null);

// Lee la sesión guardada para que no se pierda al recargar la página
function leerSesion() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(leerSesion);

  function guardarSesion({ token, user }) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  }

  async function login(datos) {
    guardarSesion(await authService.iniciarSesion(datos));
  }

  async function register(datos) {
    guardarSesion(await authService.registrar(datos));
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAdmin: user?.rol === 'admin', login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook propio para usar el contexto sin repetir useContext en cada componente
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
