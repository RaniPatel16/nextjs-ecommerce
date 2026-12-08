import { Suspense } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getAdminDashboardStats } from "@/lib/services/stats.service";
import { STATUS_BADGE_STYLES } from "@/lib/order-status";
import { RevenueCards } from "@/components/admin/RevenueCards";
import type { OrderStatus } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [staff, stats] = await Promise.all([
    getCurrentUser(),
    getAdminDashboardStats(),
  ]);

  const isAdmin = staff?.role === "ADMIN";
  const totalSafe = Math.max(1, stats.orders.total);

  const pipelineRows = [
    { label: "Pending Review", value: stats.orders.pending, bar: "bg-amber-500" },
    {
      label: "Confirmed / Shipped",
      value: stats.orders.inProgress,
      bar: "bg-indigo-600",
    },
    { label: "Delivered", value: stats.orders.delivered, bar: "bg-teal-600" },
    {
      label: "Return Requests",
      value: stats.orders.returnRequested,
      bar: "bg-orange-500",
    },
    {
      label: "Cancelled / Rejected",
      value: stats.orders.cancelledOrRejected,
      bar: "bg-slate-400",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-indigo-950">
            Store Operations Overview
          </h2>
          <p className="text-xs text-slate-500">
            Live order metrics, inventory alerts, and COD revenue ledger
          </p>
        </div>
        <div className="flex gap-3 text-xs">
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2">
            <span className="text-slate-500">Total Orders: </span>
            <strong className="text-indigo-950">{stats.orders.total}</strong>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2">
            <span className="text-slate-500">Active Products: </span>
            <strong className="text-indigo-950">{stats.totalProducts}</strong>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2">
            <span className="text-slate-500">Customers: </span>
            <strong className="text-indigo-950">{stats.totalCustomers}</strong>
          </div>
        </div>
      </div>

      {isAdmin ? (
        <section className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Revenue Ledger (COD Delivered Sales &minus; Approved Returns)
          </h3>
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-200" />
                ))}
              </div>
            }
          >
            <RevenueCards />
          </Suspense>
        </section>
      ) : (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-5 py-4 text-sm text-indigo-900">
          Signed in as <strong>MANAGER</strong>. You can manage orders and
          products. Financial revenue ledger and user role controls are restricted
          to <strong>ADMIN</strong>.
        </div>
      )}

      {/* Split Workspace: Left Pipeline + Recent Orders, Right Inventory Alerts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-indigo-950">Order Fulfillment Pipeline</h3>
              <Link
                href="/admin/orders"
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Open Pending Queue &rarr;
              </Link>
            </div>
            <div className="space-y-3">
              {pipelineRows.map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{row.label}</span>
                    <span className="font-bold">{row.value}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.bar}`}
                      style={{ width: `${Math.round((row.value / totalSafe) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-indigo-950">Recent Orders Feed</h3>
              <Link
                href="/admin/orders?status=ALL"
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                View All &rarr;
              </Link>
            </div>
            {stats.recentOrders.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">No orders placed yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-100 text-xs text-slate-500">
                    <tr>
                      <th className="py-2.5">Order</th>
                      <th className="py-2.5">Customer</th>
                      <th className="py-2.5">Status</th>
                      <th className="py-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {stats.recentOrders.map((order) => (
                      <tr key={order._id}>
                        <td className="py-2.5 font-medium">
                          <Link
                            href={`/admin/orders/${order._id}`}
                            className="text-indigo-900 hover:underline"
                          >
                            {order.orderNumber}
                          </Link>
                        </td>
                        <td className="py-2.5 text-slate-600">{order.customerName}</td>
                        <td className="py-2.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              STATUS_BADGE_STYLES[order.status as OrderStatus]
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-semibold">
                          ${order.total.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <section className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm h-fit space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-indigo-950">Low-Stock Alerts (&le; 5)</h3>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              Manage
            </Link>
          </div>
          {stats.lowStockProducts.length === 0 ? (
            <p className="py-4 text-sm text-slate-500">
              All active products have healthy stock.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 text-sm">
              {stats.lowStockProducts.map((p) => (
                <li key={p._id} className="py-2.5 flex items-center justify-between gap-2">
                  <Link
                    href={`/admin/products/${p._id}/edit`}
                    className="font-medium text-slate-800 hover:underline truncate"
                  >
                    {p.name}
                  </Link>
                  <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
