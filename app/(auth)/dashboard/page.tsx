"use client";

import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/provider/auth-provider";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const { user, logoutUser } = useAuthContext();
  const handleLogout = async () => {
    const res = await logoutUser();
    console.log("[handleLogout]", res);
    if (res) router.push("/login");
  };
  return (
    <div>
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p>Bienvenido {user?.email}</p>
      <div className="text-center space-y-4">
        <p className="text-green-600">Estás logueado como:</p>
        <pre className=" p-2 rounded text-left text-sm">
          {JSON.stringify(user, null, 2)}
        </pre>
        <Button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cerrar sesión
        </Button>
      </div>
    </div>
  );
}
