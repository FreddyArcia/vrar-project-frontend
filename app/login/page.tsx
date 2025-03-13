"use client";

import { BoxAtom } from "@/components/atoms/box";
import { ColumnAtom } from "@/components/atoms/column";
import { HeadingAtom } from "@/components/atoms/heading";
import { RowAtom } from "@/components/atoms/row";
import { SectionAtom } from "@/components/atoms/section";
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
    <SectionAtom padding="p-0" style={{ height: "100vh" }}>
      <RowAtom style={{ height: "100%" }}>
        <ColumnAtom align="center">
          <BoxAtom>
            <form onSubmit={handleLogin} className="space-y-4">
              <HeadingAtom>Login</HeadingAtom>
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
                <label className="block mb-1 text-sm font-medium">
                  Password
                </label>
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
          </BoxAtom>
          <BoxAtom>
            <form onSubmit={handleSignup} className="space-y-4">
              <HeadingAtom>Registro</HeadingAtom>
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
                <label className="block mb-1 text-sm font-medium">
                  Password
                </label>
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
          </BoxAtom>
        </ColumnAtom>
        <ColumnAtom
          align="center"
          justify="center"
          className="bg-linear-(--linear-gradient)"
          style={{ height: "100%" }}
        >
          <BoxAtom>
            <h3>Leading the Way in 3D Visualization</h3>
          </BoxAtom>
        </ColumnAtom>
      </RowAtom>
    </SectionAtom>
  );
}
