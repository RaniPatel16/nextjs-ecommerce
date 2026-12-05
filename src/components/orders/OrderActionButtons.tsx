"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAllowedTransitions, type TransitionRule } from "@/lib/order-status";
import { updateOrderStatusAction } from "@/actions/order.actions";
import type { OrderStatus, UserRole } from "@/types";

export function OrderActionButtons({
  orderId,
  currentStatus,
  role,
  deliveredAt,
}: {
  orderId: string;
  currentStatus: OrderStatus;
  role: UserRole;
  deliveredAt?: string;
}) {
  const router = useRouter();
  const allowed = getAllowedTransitions(currentStatus, role, deliveredAt);

  const [selectedRule, setSelectedRule] = useState<TransitionRule | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (allowed.length === 0) return null;

  async function handleConfirm() {
    if (!selectedRule) return;
    setErrorMsg("");

    if (selectedRule.requiresNote && note.trim().length < 3) {
      setErrorMsg("Please enter a short reason (at least 3 characters).");
      return;
    }

    setPending(true);
    const res = await updateOrderStatusAction({
      orderId,
      nextStatus: selectedRule.to,
      note: note.trim() || undefined,
    });
    setPending(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    setSelectedRule(null);
    setNote("");
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {allowed.map((rule) => {
          const isDanger =
            rule.to === "CANCELLED" ||
            rule.to === "REJECTED" ||
            rule.to === "RETURN_REJECTED";
          return (
            <button
              key={rule.to}
              type="button"
              onClick={() => {
                setSelectedRule(rule);
                setErrorMsg("");
                setNote("");
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isDanger
                  ? "border border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                  : "bg-gray-900 text-white hover:bg-gray-800"
              }`}
            >
              {rule.label}
            </button>
          );
        })}
      </div>

      {selectedRule && (
        <div className="rounded-xl border border-gray-300 bg-gray-50 p-4 space-y-3">
          <p className="text-sm font-semibold text-gray-900">
            Confirm: {selectedRule.label}
          </p>

          <div>
            <label
              htmlFor="status-note"
              className="block text-xs font-medium text-gray-700"
            >
              {selectedRule.requiresNote ? "Reason (required)" : "Note (optional)"}
            </label>
            <textarea
              id="status-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter a short note or reason..."
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-red-600">
              {errorMsg}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              disabled={pending}
              onClick={handleConfirm}
              className="rounded-lg bg-gray-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-gray-800 disabled:opacity-60"
            >
              {pending ? "Updating..." : "Confirm"}
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => setSelectedRule(null)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
