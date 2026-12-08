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
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/products", label: "Products" },
    { href: "/admin/orders", label: "Orders" },
    ...(user.role === "ADMIN" ? [{ href: "/admin/users", label: "Users" }] : []),
    { href: "/admin/reviews", label: "Reviews" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top Full-Width Indigo Command Header */}
      <header className="sticky top-0 z-30 border-b border-indigo-900 bg-indigo-950 text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-lg font-bold tracking-tight">
              VelvetCart <span className="text-teal-400">Workspace</span>
            </Link>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                user.role === "ADMIN"
                  ? "bg-teal-400 text-indigo-950"
                  : "bg-indigo-800 text-indigo-100"
              }`}
            >
              {user.role}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-indigo-200">
              {user.email}
            </span>
            <Link
              href="/admin/products/new"
              className="rounded-lg bg-teal-500 px-3 py-1.5 text-xs font-bold text-indigo-950 hover:bg-teal-400 transition"
            >
              + New Product
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-indigo-700 px-3 py-1.5 text-xs font-medium text-indigo-100 hover:bg-indigo-900 transition"
            >
              Storefront &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* Centered Floating SaaS Workspace */}
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-24">
              <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Console Menu
              </p>
              <nav className="flex flex-row flex-wrap gap-1 lg:flex-col">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-900 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <main className="lg:col-span-10 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
