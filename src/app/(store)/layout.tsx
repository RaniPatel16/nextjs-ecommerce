import { ReactNode } from "react";
import { Navbar } from "@/components/store/Navbar";
import { Footer } from "@/components/store/Footer";
import { ClientShell } from "@/components/ui/ClientShell";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <ClientShell>
        <main className="flex-1">{children}</main>
      </ClientShell>
      <Footer />
    </div>
  );
}
