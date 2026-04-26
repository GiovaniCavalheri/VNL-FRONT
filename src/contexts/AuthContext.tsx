import { createContext, useContext, useState, type ReactNode } from "react";
import { api } from "../services/api";

interface AuthContextType {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  register: (name: string, email: string, password: string) => Promise<void>;
}

const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  async function login(email: string, password: string) {
    const response = await api.post("/auth/login", { email, password });
    const { token } = response.data;
    localStorage.setItem("token", token);
    setToken(token);
  }

  async function register(name: string, email: string, password: string) {
  await api.post("/users", { name, email, password })
}


  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

async function login(email: string, password: string) {
  const response = await api.post("/auth/login", { email, password });
  const { token } = response.data;
  localStorage.setItem("token", token);

  const payload = JSON.parse(atob(token.split(".")[1]));
  localStorage.setItem("userId", payload.id);

  setToken(token);
}



  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
        register,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
