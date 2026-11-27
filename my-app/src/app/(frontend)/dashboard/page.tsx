"use client";

import { useCurrentUser } from "../../../../hooks/use-current-user";
import { useLogout } from "../../../../hooks/use-logout";

export default function DashboardPage() {
  const { data: user, isLoading, isError } = useCurrentUser();

  const { mutate: logout, isPending } = useLogout();

  if (isLoading) {
    return <p className="p-8">Loading dashboard...</p>;
  }

  if (isError) {
    return <p className="p-8">Please log in to continue.</p>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-gray-900">
        Welcome, {user.name}!
      </h1>

      <p className="mt-2 text-gray-600">Email: {user.email}</p>

      <p className="mt-1 text-gray-600">Role: {user.role}</p>
      <button
        onClick={() => logout()}
        disabled={isPending}
        className="mt-6 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
      >
        {isPending ? "Logging out..." : "Logout"}
      </button>
    </main>
  );
}
