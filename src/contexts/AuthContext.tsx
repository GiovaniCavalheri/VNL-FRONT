import { createContext, useState, type ReactNode } from "react";
import { api } from "../services/api";

interface AuthContextType {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  register: (name: string, email: string, password: string) => Promise<void>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  async function login(email: string, password: string) {
    const response = await api.post("/auth/login", { email, password });
    const { token } = response.data;
    localStorage.setItem("token", token);
    const payload = JSON.parse(atob(token.split(".")[1]));
    localStorage.setItem("userId", payload.id);
    const userResponse = await api.get(`/users/${payload.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.setItem("userName", userResponse.data.name);

    setToken(token);
  }

  async function register(name: string, email: string, password: string) {
    await api.post("/users", { name, email, password });
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{ token, login, logout, register, isAuthenticated: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
}
