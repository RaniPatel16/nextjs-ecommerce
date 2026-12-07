import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";
import type { UserRole } from "@/types";

export class AuthError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  await connectToDatabase();
  const dbUser = await User.findById(session.user.id)
    .select("name email role isBlocked")
    .lean();

  if (!dbUser || dbUser.isBlocked) {
    return null;
  }

  return {
    id: String(dbUser._id),
    name: dbUser.name || session.user.name || "User",
    email: dbUser.email || session.user.email || "",
    role: (dbUser.role as UserRole) || "USER",
  };
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new AuthError("Authentication required", 401);
  }
  return user;
}

export async function requireStaff(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "ADMIN" && user.role !== "MANAGER") {
    throw new AuthError("Staff or Admin access required", 403);
  }
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "ADMIN") {
    throw new AuthError("Admin access required", 403);
  }
  return user;
}
