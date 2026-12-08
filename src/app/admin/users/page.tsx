import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth-helpers";
import { User } from "@/models/User";
import { Order } from "@/models/Order";
import { UserManagementRow } from "@/components/admin/UserManagementRow";
import type { UserRole } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const admin = await requireAdmin();
  await connectToDatabase();

  const [users, orderCounts] = await Promise.all([
    User.find({}).sort({ createdAt: -1 }).lean(),
    Order.aggregate([{ $group: { _id: "$user", count: { $sum: 1 } } }]),
  ]);

  const countMap = new Map<string, number>(
    orderCounts.map((row) => [String(row._id), Number(row.count)])
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold uppercase tracking-wider text-[#282C3F]">
          Users &amp; Roles
        </h2>
        <p className="text-xs text-[#696B79]">
          Registered users, roles (USER / ADMIN), order counts, and account status.
        </p>
      </div>

      <div className="rounded-sm border border-[#EAEAEC] bg-white overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#EAEAEC] bg-[#F5F5F6] text-[#696B79] uppercase">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3 text-right">Orders</th>
              <th className="px-4 py-3 text-right">Status Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {users.map((u) => (
              <UserManagementRow
                key={String(u._id)}
                isSelf={String(u._id) === admin.id}
                orderCount={countMap.get(String(u._id)) ?? 0}
                user={{
                  _id: String(u._id),
                  name: u.name,
                  email: u.email,
                  role: (u.role as UserRole) || "USER",
                  isBlocked: Boolean(u.isBlocked),
                  createdAt: new Date(u.createdAt).toISOString(),
                }}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
