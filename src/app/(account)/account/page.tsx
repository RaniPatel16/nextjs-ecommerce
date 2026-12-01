import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";

export const dynamic = "force-dynamic";

export default async function AccountProfilePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/account");
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="text-xs font-medium uppercase text-gray-500">Name</dt>
          <dd className="mt-1 text-sm font-semibold text-gray-900">{user.name}</dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="text-xs font-medium uppercase text-gray-500">Email</dt>
          <dd className="mt-1 text-sm font-semibold text-gray-900">{user.email}</dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="text-xs font-medium uppercase text-gray-500">Account Role</dt>
          <dd className="mt-1 inline-block rounded-full bg-gray-900 px-2.5 py-0.5 text-xs font-medium text-white">
            {user.role}
          </dd>
        </div>
      </dl>
    </div>
  );
}
