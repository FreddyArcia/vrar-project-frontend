import { AppSidebar } from "@/components/molecules/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <header className="shadow p-4 flex justify-between items-center">
          <SidebarTrigger />
          <h1 className="text-lg font-bold">Zona Privada</h1>
        </header>
        <div className="shadow p-4 flex justify-between items-center">
          {children}
        </div>
        <footer className="text-center py-2 text-xs text-gray-500">
          &copy; {new Date().getFullYear()} VR AR - Dashboard
        </footer>
      </main>
    </SidebarProvider>
  );
}
