"use client";

import { useCurrentUser } from "../../../../hooks/use-current-user";
import { useDashboardStats } from "../../../../hooks/use-dashboard-stats";
import { useLogout } from "../../../../hooks/use-logout";

export default function DashboardPage() {
  const { data: user, isLoading, isError } = useCurrentUser();
  const {
    data: dashboardData,
    isLoading: statsLoading,
    isError: statsError,
  } = useDashboardStats();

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
      {statsLoading ? (
        <p>Loading statistics...</p>
      ) : statsError ? (
        <p className="text-red-500">Failed to load statistics.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            { label: "Total Tickets", value: dashboardData.stats.total },
            { label: "Open", value: dashboardData.stats.open },
            { label: "In Progress", value: dashboardData.stats.inProgress },
            { label: "Resolved", value: dashboardData.stats.resolved },
            { label: "Closed", value: dashboardData.stats.closed },
            { label: "High Priority", value: dashboardData.stats.highPriority },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="mt-2 text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>
      )}
      <div>
        <h2>Recent Tickets</h2>
        {dashboardData?.recentTickets.length === 0 ? (
          <p>No Tickets yet</p>
        ) : (
          dashboardData?.recentTickets.map(
            (ticket: {
              id: string;
              ticketNumber: string;
              subject: string;
              status: string;
              createdAt: string;
              createdBy: { name: string };
            }) => (
              <div key={ticket.id}>
                <div>
                  <p>{ticket.subject}</p>
                  <span>{ticket.status}</span>
                </div>
                <p>
                  {ticket.ticketNumber} {ticket.createdBy.name}
                </p>
                <p>{new Date(ticket.createdAt).toLocaleString()}</p>
              </div>
            ),
          )
        )}
      </div>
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
