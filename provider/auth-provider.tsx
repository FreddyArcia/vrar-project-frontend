"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useAuth } from "@/lib/hooks/useAuth";
import { PoginPayload, SignupPayload } from "@/lib/api/auth";
import { LoginSuccessResponse } from "@/lib/interfaces/auth.interface";
import Cookies from "js-cookie";

type User = {
  email: string;
  role: string;
  uuid: string;
  verified: boolean;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  loginUser: (payload: PoginPayload) => Promise<LoginSuccessResponse | null>;
  logoutUser: () => Promise<any>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const {
    loginUser: loginHook,
    logoutUser: logoutHook,
    loading,
    error,
  } = useAuth();

  // Cargar el user/token del localStorage al iniciar (SSR no usa localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    const storedToken = localStorage.getItem("authToken");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  const loginUser = async (payload: PoginPayload) => {
    const res = await loginHook(payload);

    if (res) {
      const { access_token, user } = res.data;

      setToken(access_token);
      setUser(user);

      localStorage.setItem("authUser", JSON.stringify(user));
      localStorage.setItem("authToken", access_token);

      Cookies.set("authToken", access_token, { expires: 1 }); // Expira en 1 día
    }

    return res;
  };
  const logoutUser = async () => {
    const res = await logoutHook(token as string);
    if (res) {
      setUser(null);
      setToken(null);

      localStorage.removeItem("authUser");
      localStorage.removeItem("authToken");

      Cookies.remove("authToken");
    }
    return res;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar el contexto de Auth
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext debe usarse dentro de AuthProvider");
  }
  return context;
};
