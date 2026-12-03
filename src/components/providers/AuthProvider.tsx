"use client";

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { CartSyncManager } from "@/components/cart/CartSyncManager";

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <CartSyncManager />
      {children}
    </SessionProvider>
  );
}
