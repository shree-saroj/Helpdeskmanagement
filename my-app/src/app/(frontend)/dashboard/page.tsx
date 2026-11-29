"use client";

import Link from "next/link";
import { useCurrentUser } from "../../../../hooks/use-current-user";
import { useDashboardStats } from "../../../../hooks/use-dashboard-stats";
// import { useLogout } from "../../../../hooks/use-logout";

type RecentTicket = {
  id: string;
  ticketNumber: string;
  subject: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED" | string;
  priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | string;
  createdAt: string;
  createdBy: { name: string };
};

function formatStatus(status: string) {
  return status.replace(/_/g, " ");
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    OPEN: "border-black/20 bg-blue-500/[0.08] text-black",
    IN_PROGRESS: "border-black bg-black text-white",
    RESOLVED: "border-black/25 bg-white text-black",
    CLOSED: "border-black/10 bg-black/[0.04] text-black/60",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${
        styles[status] ?? "border-black/15 bg-white text-black"
      }`}
    >
      {formatStatus(status)}
    </span>
  );
}

export default function DashboardPage() {
  const { data: user, isLoading, isError } = useCurrentUser();
  const {
    data: dashboardData,
    isLoading: statsLoading,
    isError: statsError,
  } = useDashboardStats();

  // const { mutate: logout, isPending } = useLogout();

  if (isLoading) {
    return (
      <main className="min-h-screen bg-white text-black">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="animate-pulse space-y-8">
            <div className="flex items-center justify-between border-b border-black/10 pb-6">
              <div className="space-y-2">
                <div className="h-7 w-56 rounded bg-black/10" />
                <div className="h-4 w-72 rounded bg-black/6" />
              </div>
              <div className="h-9 w-24 rounded-md bg-black/10" />
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-24 rounded-lg border border-black/10 bg-blue-500/3 p-4"
                />
              ))}
            </div>

            <div className="h-64 rounded-lg border border-black/10 bg-blue-500/2" />
          </div>
        </div>
      </main>
    );
  }

  if (isError || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-6 text-black">
        <div className="w-full max-w-md rounded-lg border border-black/15 bg-white p-8 text-center">
          <h1 className="text-lg font-semibold tracking-tight text-black">
            Session Required
          </h1>
          <p className="mt-2 text-sm text-black/60">
            Please log in to access your help desk dashboard.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-black/85"
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  const statItems = dashboardData
    ? [
        {
          label: "Total Tickets",
          value: dashboardData.stats.total,
          accent: false,
        },
        { label: "Open", value: dashboardData.stats.open, accent: true },
        {
          label: "In Progress",
          value: dashboardData.stats.inProgress,
          accent: false,
        },
        {
          label: "Resolved",
          value: dashboardData.stats.resolved,
          accent: false,
        },
        { label: "Closed", value: dashboardData.stats.closed, accent: false },
        {
          label: "High Priority",
          value: dashboardData.stats.highPriority,
          accent: true,
        },
      ]
    : [];

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Top Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-black">
                Welcome back, {user.name}
              </h1>
              <span className="rounded-full border border-blue-500/25 bg-blue-500/[0.07] px-2.5 py-0.5 text-xs font-medium text-black">
                {user.role === "SUPPORT_STAFF" ? "Support Staff" : "Customer"}
              </span>
            </div>
            <p className="mt-1 text-sm text-black/60">{user.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/tickets"
              className="rounded-md border border-black/20 bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              All Tickets
            </Link>
            {user.role === "CUSTOMER" && (
              <Link
                href="/dashboard/tickets/new"
                className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                + New Ticket
              </Link>
            )}
            {/* <button
              type="button"
              onClick={() => logout()}
              disabled={isPending}
              className="rounded-md border border-black/20 bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              {isPending ? "Logging out..." : "Logout"}
            </button> */}
          </div>
        </header>

        {/* Stats Overview */}
        <section aria-label="Ticket statistics" className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-black/50">
            Overview
          </h2>

          {statsLoading ? (
            <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-24 animate-pulse rounded-lg border border-black/10 bg-blue-500/3 p-4"
                />
              ))}
            </div>
          ) : statsError || !dashboardData ? (
            <div className="mt-3 rounded-lg border border-black/20 bg-blue-500/4 p-4 text-sm text-black">
              Unable to load ticket statistics right now. Please refresh and try
              again.
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {statItems.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-lg border p-4 transition ${
                    item.accent
                      ? "border-blue-500/25 bg-blue-500/5"
                      : "border-black/12 bg-white"
                  }`}
                >
                  <p className="text-xs font-medium text-black/60">
                    {item.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-black tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Tickets Table */}
        <section aria-label="Recent tickets" className="mt-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-black">
                Recent Tickets
              </h2>
              <p className="mt-0.5 text-xs text-black/55">
                Latest support activity across your workspace
              </p>
            </div>
            <Link
              href="/dashboard/tickets"
              className="text-xs font-medium text-black underline-offset-4 hover:underline"
            >
              View full list →
            </Link>
          </div>

          <div className="mt-4 overflow-hidden rounded-lg border border-black/15 bg-white">
            {statsLoading ? (
              <div className="space-y-3 p-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 animate-pulse rounded bg-blue-500/4"
                  />
                ))}
              </div>
            ) : !dashboardData || dashboardData.recentTickets.length === 0 ? (
              <div className="flex flex-col items-center justify-center bg-blue-500/3 px-6 py-12 text-center">
                <p className="text-sm font-medium text-black">No tickets yet</p>
                <p className="mt-1 max-w-sm text-xs text-black/60">
                  {user.role === "CUSTOMER"
                    ? "Create your first support ticket to get help from our team."
                    : "Incoming customer tickets will appear here automatically."}
                </p>
                {user.role === "CUSTOMER" && (
                  <Link
                    href="/dashboard/tickets/new"
                    className="mt-4 rounded-md bg-black px-4 py-2 text-xs font-medium text-white transition hover:bg-black/85"
                  >
                    Create Ticket
                  </Link>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/12 bg-blue-500/6 text-xs font-medium uppercase tracking-wider text-black/65">
                      <th className="px-4 py-3">Ticket</th>
                      <th className="px-4 py-3">Subject</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Created By</th>
                      <th className="px-4 py-3 text-right">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {dashboardData.recentTickets.map((ticket: RecentTicket) => (
                      <tr
                        key={ticket.id}
                        className="transition-colors hover:bg-blue-500/4"
                      >
                        <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-medium text-black/75">
                          <Link
                            href={`/dashboard/tickets/${ticket.id}`}
                            className="hover:text-black hover:underline"
                          >
                            {ticket.ticketNumber}
                          </Link>
                        </td>
                        <td className="max-w-xs truncate px-4 py-3.5 font-medium text-black">
                          <Link
                            href={`/dashboard/tickets/${ticket.id}`}
                            className="hover:underline"
                          >
                            {ticket.subject}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <StatusBadge status={ticket.status} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-black/70">
                          {ticket.createdBy.name}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-right text-xs text-black/55">
                          {new Date(ticket.createdAt).toLocaleDateString(
                            undefined,
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
