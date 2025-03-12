"use client";

import { useAuthContext } from "@/provider/auth-provider";

export default function ProfilePage() {
  const { user } = useAuthContext();

  return (
    <div>
      <h2 className="text-2xl font-bold">Perfil de Usuario</h2>
      <pre className="bg-gray-100 p-4 rounded mt-4">
        {JSON.stringify(user, null, 2)}
      </pre>
    </div>
  );
}
