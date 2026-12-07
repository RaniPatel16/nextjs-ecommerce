import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/admin");
  }

  if (user.role !== "ADMIN" && user.role !== "MANAGER") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-indigo-50 px-4">
        <div className="max-w-md rounded-2xl border border-indigo-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-indigo-950">Access Denied</h1>
          <p className="mt-2 text-sm text-slate-600">
            You are signed in as a Customer (USER). Administrator or Manager
            privileges are required to access the Operations Console.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Return to Storefront
          </Link>
        </div>
      </div>
    );
  }

  const navLinks = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/products", label: "Products" },
    { href: "/admin/orders", label: "Orders" },
    ...(user.role === "ADMIN" ? [{ href: "/admin/users", label: "Users & Roles" }] : []),
    { href: "/admin/reviews", label: "Reviews" },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside className="w-64 shrink-0 bg-indigo-950 text-indigo-100 flex flex-col">
        <div className="border-b border-indigo-900 px-5 py-5">
          <Link href="/admin" className="text-lg font-bold tracking-tight text-white">
            VelvetCart <span className="text-teal-400">Ops</span>
          </Link>
          <p className="mt-0.5 text-xs text-indigo-300">
            {user.role === "ADMIN" ? "Administrator Workspace" : "Manager Workspace"}
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-indigo-100 hover:bg-indigo-900 hover:text-white transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-indigo-900 p-4">
          <Link
            href="/"
            className="block rounded-xl border border-indigo-700 px-3 py-2 text-center text-xs font-medium text-indigo-200 hover:bg-indigo-900"
          >
            &larr; Back to Storefront
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
          <h1 className="text-base font-semibold text-indigo-950">
            Operations Console
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">{user.email}</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                user.role === "ADMIN"
                  ? "bg-indigo-950 text-teal-300"
                  : "bg-teal-100 text-teal-900"
              }`}
            >
              {user.role}
            </span>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
