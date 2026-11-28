"use client";
import { useState } from "react";
import { useRegister } from "../../../../hooks/use-register";
import Link from "next/link";


export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending, isSuccess, isError, error } = useRegister();

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    mutate({
      name,
      email,
      password,
    });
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
              Create an account
            </h1>
            <p className="mt-1 text-sm text-black/60">
              Register for Help Desk Management System
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div>
              <label
                htmlFor="register-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Full Name
              </label>
              <input
                id="register-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label
                htmlFor="register-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Email
              </label>
              <input
                id="register-email"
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
                htmlFor="register-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Password
              </label>
              <input
                id="register-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
                placeholder="Create a password"
              />
              <p className="mt-1 text-xs text-black/55">Minimum 8 characters</p>
            </div>

            {isError && (
              <div
                role="alert"
                className="rounded-md border border-black/25 bg-blue-500/10 px-3.5 py-2.5 text-sm font-medium text-black"
              >
                {error.message}
              </div>
            )}

            {isSuccess && (
              <div
                role="status"
                className="rounded-md border border-blue-500/25 bg-blue-500/5 px-3.5 py-2.5 text-sm font-medium text-black"
              >
                Account created successfully!
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              {isPending ? "Creating account..." : "Register"}
            </button>

            <p className="border-t border-black/10 pt-4 text-center text-xs text-black/60">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-black underline hover:text-black/75"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
