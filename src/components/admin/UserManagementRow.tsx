"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateUserAccessAction } from "@/actions/user.actions";
import type { UserRole } from "@/types";

export function UserManagementRow({
  user,
  isSelf,
  orderCount,
}: {
  user: {
    _id: string;
    name: string;
    email: string;
    role: UserRole;
    isBlocked: boolean;
    createdAt: string;
  };
  isSelf: boolean;
  orderCount: number;
}) {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>(user.role);
  const [isBlocked, setIsBlocked] = useState(user.isBlocked);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSave(nextRole: UserRole, nextBlocked: boolean) {
    setMessage("");
    startTransition(async () => {
      const res = await updateUserAccessAction({
        userId: user._id,
        role: nextRole,
        isBlocked: nextBlocked,
      });
      setMessage(res.message);
      if (res.success) {
        router.refresh();
      }
    });
  }

  return (
    <tr>
      <td className="px-4 py-3 font-medium text-slate-900">
        {user.name}
        {isSelf && (
          <span className="ml-2 rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
            YOU
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-slate-600">{user.email}</td>
      <td className="px-4 py-3">
        <select
          aria-label={`Role for ${user.email}`}
          disabled={isSelf || pending}
          value={role}
          onChange={(e) => {
            const nextRole = e.target.value as UserRole;
            setRole(nextRole);
            handleSave(nextRole, isBlocked);
          }}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 disabled:opacity-50"
        >
          <option value="USER">USER</option>
          <option value="MANAGER">MANAGER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </td>
      <td className="px-4 py-3 text-slate-500">
        {new Date(user.createdAt).toLocaleDateString()}
      </td>
      <td className="px-4 py-3 text-right font-semibold">{orderCount}</td>
      <td className="px-4 py-3 text-right space-y-1">
        <button
          type="button"
          disabled={isSelf || pending}
          onClick={() => {
            const nextBlocked = !isBlocked;
            setIsBlocked(nextBlocked);
            handleSave(role, nextBlocked);
          }}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold disabled:opacity-40 ${
            isBlocked
              ? "bg-teal-600 text-white hover:bg-teal-700"
              : "border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100"
          }`}
        >
          {isBlocked ? "Unblock" : "Block"}
        </button>
        {message && <p className="text-[11px] text-slate-500">{message}</p>}
      </td>
    </tr>
  );
}
