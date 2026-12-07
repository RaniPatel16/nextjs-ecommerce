import type { OrderStatus, UserRole } from "@/types";

export interface TransitionRule {
  to: OrderStatus;
  roles: UserRole[];
  label: string;
  requiresNote: boolean;
}

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const ORDER_TRANSITIONS: Record<OrderStatus, TransitionRule[]> = {
  PENDING: [
    {
      to: "CONFIRMED",
      roles: ["ADMIN", "MANAGER"],
      label: "Confirm Order",
      requiresNote: false,
    },
    {
      to: "REJECTED",
      roles: ["ADMIN", "MANAGER"],
      label: "Reject Order",
      requiresNote: true,
    },
    {
      to: "CANCELLED",
      roles: ["USER", "ADMIN", "MANAGER"],
      label: "Cancel Order",
      requiresNote: true,
    },
  ],
  CONFIRMED: [
    {
      to: "SHIPPED",
      roles: ["ADMIN", "MANAGER"],
      label: "Mark Shipped",
      requiresNote: false,
    },
    {
      to: "REJECTED",
      roles: ["ADMIN", "MANAGER"],
      label: "Reject Order",
      requiresNote: true,
    },
    {
      to: "CANCELLED",
      roles: ["USER", "ADMIN", "MANAGER"],
      label: "Cancel Order",
      requiresNote: true,
    },
  ],
  SHIPPED: [
    {
      to: "DELIVERED",
      roles: ["ADMIN", "MANAGER"],
      label: "Mark Delivered",
      requiresNote: false,
    },
  ],
  DELIVERED: [
    {
      to: "RETURN_REQUESTED",
      roles: ["USER"],
      label: "Request Return",
      requiresNote: true,
    },
  ],
  RETURN_REQUESTED: [
    {
      to: "RETURNED",
      roles: ["ADMIN", "MANAGER"],
      label: "Approve Return",
      requiresNote: false,
    },
    {
      to: "RETURN_REJECTED",
      roles: ["ADMIN", "MANAGER"],
      label: "Reject Return",
      requiresNote: true,
    },
  ],
  CANCELLED: [],
  REJECTED: [],
  RETURNED: [],
  RETURN_REJECTED: [],
};

export function isWithinReturnWindow(deliveredAt?: string | Date | null): boolean {
  if (!deliveredAt) return false;
  const elapsed = Date.now() - new Date(deliveredAt).getTime();
  return elapsed >= 0 && elapsed <= SEVEN_DAYS_MS;
}

export function getAllowedTransitions(
  currentStatus: OrderStatus,
  role: UserRole,
  deliveredAt?: string | Date | null
): TransitionRule[] {
  const rules = ORDER_TRANSITIONS[currentStatus] ?? [];
  return rules.filter((rule) => {
    if (!rule.roles.includes(role)) return false;
    if (rule.to === "RETURN_REQUESTED") {
      return isWithinReturnWindow(deliveredAt);
    }
    return true;
  });
}

export function findTransitionRule(
  currentStatus: OrderStatus,
  nextStatus: OrderStatus,
  role: UserRole,
  deliveredAt?: string | Date | null
): TransitionRule | null {
  const allowed = getAllowedTransitions(currentStatus, role, deliveredAt);
  return allowed.find((r) => r.to === nextStatus) ?? null;
}

export const STATUS_BADGE_STYLES: Record<OrderStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-sky-100 text-sky-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  DELIVERED: "bg-teal-100 text-teal-800",
  CANCELLED: "bg-stone-200 text-stone-800",
  REJECTED: "bg-rose-100 text-rose-800",
  RETURN_REQUESTED: "bg-orange-100 text-orange-800",
  RETURNED: "bg-purple-100 text-purple-800",
  RETURN_REJECTED: "bg-pink-100 text-pink-800",
};
