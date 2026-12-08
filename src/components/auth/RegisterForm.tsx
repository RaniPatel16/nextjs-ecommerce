"use client";

import { useActionState, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUserAction } from "@/actions/auth.actions";

export function RegisterForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(registerUserAction, null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (state?.success) {
      const timer = setTimeout(() => router.push("/login"), 1200);
      return () => clearTimeout(timer);
    }
  }, [state?.success, router]);

  return (
    <div className="w-full max-w-md rounded-sm border border-[#EAEAEC] bg-white p-8 shadow-sm">
      <h1 className="text-xl font-extrabold uppercase tracking-wider text-[#282C3F]">
        Join VELMORA
      </h1>
      <p className="mt-1 text-xs text-[#696B79]">
        Create an account to save your bag, track orders, and review purchases.
      </p>

      {state?.message && (
        <div
          role="alert"
          className={`mt-4 rounded-lg border px-3 py-2 text-sm ${
            state.success
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="reg-name" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            id="reg-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-describedby={state?.fieldErrors?.name ? "reg-name-err" : undefined}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          {state?.fieldErrors?.name?.[0] && (
            <p id="reg-name-err" role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby={state?.fieldErrors?.email ? "reg-email-err" : undefined}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          {state?.fieldErrors?.email?.[0] && (
            <p id="reg-email-err" role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reg-password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="reg-password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={state?.fieldErrors?.password ? "reg-pass-err" : undefined}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          {state?.fieldErrors?.password?.[0] && (
            <p id="reg-pass-err" role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.password[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reg-confirm" className="block text-sm font-medium text-gray-700">
            Confirm Password
          </label>
          <input
            id="reg-confirm"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            aria-describedby={
              state?.fieldErrors?.confirmPassword ? "reg-confirm-err" : undefined
            }
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          {state?.fieldErrors?.confirmPassword?.[0] && (
            <p id="reg-confirm-err" role="alert" className="mt-1 text-xs text-red-600">
              {state.fieldErrors.confirmPassword[0]}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-sm bg-[#FF3F6C] px-4 py-3 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-[#e6335e] disabled:opacity-60 transition"
        >
          {pending ? "Creating Account..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[#696B79]">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-[#FF3F6C] hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
