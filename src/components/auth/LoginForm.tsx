"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginSchema } from "@/lib/validations/auth.schema";

export function LoginForm({
  callbackUrl = "/",
  googleEnabled = false,
  initialError,
}: {
  callbackUrl?: string;
  googleEnabled?: boolean;
  initialError?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [errorMsg, setErrorMsg] = useState(() => {
    if (!initialError) return "";
    if (initialError === "CredentialsSignin") return "Invalid email or password.";
    if (initialError === "Configuration") {
      return "Authentication server configuration error. Please check AUTH_SECRET in environment variables.";
    }
    return "Authentication failed. Please try again.";
  });
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setFieldErrors({});

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setPending(true);
    try {
      const res = await signIn("credentials", {
        email: parsed.data.email,
        password: parsed.data.password,
        redirect: false,
      });

      if (res?.error) {
        setErrorMsg("Invalid email or password.");
        setPending(false);
        return;
      }

      let targetUrl = callbackUrl;
      if (callbackUrl === "/") {
        const sessionRes = await fetch("/api/auth/session");
        if (sessionRes.ok) {
          const sessionData = await sessionRes.json();
          const role = sessionData?.user?.role;
          if (role === "ADMIN") {
            targetUrl = "/admin";
          }
        }
      }

      router.push(targetUrl);
      router.refresh();
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-sm border border-[#EAEAEC] bg-white p-8 shadow-sm">
      <h1 className="text-xl font-extrabold uppercase tracking-wider text-[#282C3F]">
        Login to VELMORA
      </h1>
      <p className="mt-1 text-xs text-[#696B79]">
        Discover Your Everyday Style. Enter your credentials below.
      </p>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          {fieldErrors.email?.[0] && (
            <p id="login-email-error" role="alert" className="mt-1 text-xs text-red-600">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
          {fieldErrors.password?.[0] && (
            <p id="login-password-error" role="alert" className="mt-1 text-xs text-red-600">
              {fieldErrors.password[0]}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-sm bg-[#FF3F6C] px-4 py-3 text-xs font-extrabold uppercase tracking-widest text-white hover:bg-[#e6335e] disabled:opacity-60 transition"
        >
          {pending ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {googleEnabled && (
        <>
          <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
            <div className="h-px flex-1 bg-gray-200" />
            <span>OR</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl })}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            Continue with Google
          </button>
        </>
      )}

      <p className="mt-6 text-center text-xs text-[#696B79]">
        New to VELMORA?{" "}
        <Link href="/register" className="font-bold text-[#FF3F6C] hover:underline">
          Create Account
        </Link>
      </p>
    </div>
  );
}
