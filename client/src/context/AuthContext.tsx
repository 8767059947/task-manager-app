import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axiosConfig";

interface User {
  id: string;
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  register: (data: RegisterData) => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  logout: () => void;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
}

interface LoginData {
  username: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // RESTORE USER FROM LOCALSTORAGE
  useEffect(() => {
  const savedUser = localStorage.getItem("user");
  console.log("RESTORE savedUser =", savedUser);

  if (savedUser) {
    console.log("SETTING USER FROM LOCALSTORAGE");
    setUser(JSON.parse(savedUser));
  }
}, []);


  // REGISTER
  const register = async (data: RegisterData) => {
    try {
      setLoading(true);
      setError(null);
      await api.post("/auth/register", data);
    } catch (err: any) {
      setError(err.response.data.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // LOGIN
  const login = async (data: LoginData) => {
    try {
      setLoading(true);
      setError(null);

      const res = await api.post("/auth/login", data);
      console.log("LOGIN RESPONSE:", res.data);


      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);

      setUser(res.data.user);
      localStorage.setItem("user", JSON.stringify(res.data.user));

    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, error, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
