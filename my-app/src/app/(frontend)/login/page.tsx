"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLogin } from "../../../../hooks/use-login";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending, isError, error } = useLogin();

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    mutate(
      { email, password },
      {
        onSuccess: () => {
          router.push("/dashboard");
        },
      },
    );
  }

return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-10 text-black">
      <div className="w-full max-w-md">
        <div className="mb-5 flex justify-center">
          <Link
            href="/"
            aria-label="HelpDesk Home"
            className="inline-flex items-center gap-2.5 rounded-md px-2 py-1 text-black transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-black text-xs font-bold tracking-wider text-white">
              HD
            </span>
            <span className="text-lg font-semibold tracking-tight text-black">
              HelpDesk
            </span>
          </Link>
        </div>

        <div className="overflow-hidden rounded-lg border border-black/15 bg-white">
          <div className="border-b border-black/10 bg-blue-500/10 px-6 py-4">
            <h1 className="text-2xl font-semibold tracking-tight text-black">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-black/60">
              Sign in to your Help Desk account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
                placeholder="Enter your password"
              />
            </div>

            {isError && (
              <div
                role="alert"
                className="rounded-md border border-black/25 bg-blue-500/10 px-3.5 py-2.5 text-sm font-medium text-black"
              >
                {error.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              {isPending ? "Signing in..." : "Login"}
            </button>

            <p className="border-t border-black/10 pt-4 text-center text-xs text-black/60">
              Need an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-black underline hover:text-black/75"
              >
                Create one
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
