"use client";

import { Button } from "@/components/ui/button";
import { SignupPayload } from "@/lib/api/auth";
import { useAuth } from "@/lib/hooks/useAuth";
import { useAuthContext } from "@/provider/auth-provider";
import { useRouter } from "next/navigation";
import { MouseEventHandler, useState } from "react";

export default function LoginPage() {
  const { user, loading, error, loginUser } = useAuthContext();
  const router = useRouter();

  // States para formularios
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await loginUser({ email: loginEmail, password: loginPassword });
    if (res?.data) router.push("/dashboard");
  };

  const {
    signupUser: signupHook,
    loading: signupLoging,
    error: signupError,
  } = useAuth();

  const signupUser = async (payload: SignupPayload) => {
    const res = await signupHook(payload);

    if (res) {
      return res.data;
    }

    return res;
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    await signupUser({
      email: signupEmail,
      password: signupPassword,
      user_name: "Miguelito",
      country: "PT",
    });
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="w-full max-w-md shadow-md rounded-md p-6 space-y-8">
        <h1 className="text-2xl font-bold text-center">Auth Playground</h1>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <h2 className="text-xl font-semibold">Login</h2>
          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Password</label>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Cargando..." : "Iniciar sesión"}
          </Button>
        </form>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-4">
          <h2 className="text-xl font-semibold">Registro</h2>
          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Password</label>
            <input
              type="password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          >
            {loading ? "Cargando..." : "Registrarse"}
          </button>
        </form>
      </div>
    </div>
  );
}
