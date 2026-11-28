"use client";

import { useState } from "react";
import Link from "next/link";
import { TicketFilters } from "../../../../../lib/api/tickets";
import { useTickets } from "../../../../../hooks/use-ticket";

export default function TicketsPage() {
  const [filters, setFilters] = useState<TicketFilters>({
    page: 1,
    limit: 10,
  });

  const { data, isPending, isError, error } = useTickets(filters);

  function updateFilter(key: keyof TicketFilters, value: string) {
    setFilters((previous) => ({
      ...previous,
      [key]: value || undefined,
      page: 1,
    }));
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Support Tickets</h1>
          <p className="text-sm text-gray-500">
            Manage and track your support requests.
          </p>
        </div>

        <Link
          href="/dashboard/tickets/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + New Ticket
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <input
          placeholder="Search ticket number or subject"
          value={filters.search ?? ""}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="rounded-lg border p-3"
        />

        <select
          value={filters.status ?? ""}
          onChange={(e) => updateFilter("status", e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">All statuses</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>

        <select
          value={filters.priority ?? ""}
          onChange={(e) => updateFilter("priority", e.target.value)}
          className="rounded-lg border p-3"
        >
          <option value="">All priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="CRITICAL">Critical</option>
        </select>
        <select
          value={filters.category ?? ""}
          onChange={(e) => updateFilter("category", e.target.value)}
          className="rounded-md border p-2"
        >
          <option value="">All Categories</option>
          <option value="SOFTWARE">Software</option>
          <option value="HARDWARE">Hardware</option>
          <option value="BILLING">Billing</option>
          <option value="TECHNICAL_SUPPORT">Technical Support</option>
          <option value="OTHERS">Others</option>
        </select>
        <select
          value={filters.category ?? ""}
          onChange={(e) => updateFilter("category", e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="SOFTWARE">Software</option>
          <option value="HARDWARE">Hardware</option>
          <option value="BILLING">Billing</option>
          <option value="TECHNICAL_SUPPORT">Technical Support</option>
          <option value="OTHERS">Others</option>
        </select>
      </div>

      {isPending && <p>Loading tickets...</p>}

      {isError && <p className="text-red-600">{error.message}</p>}

      {!isPending && !isError && data?.tickets.length === 0 && (
        <p className="rounded-lg border p-8 text-center text-gray-500">
          No tickets found.
        </p>
      )}

      {data && data.tickets.length > 0 && (
        <>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">Ticket</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Created By</th>
                </tr>
              </thead>

              <tbody>
                {data.tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-t">
                    <td className="p-3 font-medium">{ticket.ticketNumber}</td>
                    <td className="p-3">{ticket.subject}</td>
                    <td className="p-3">
                      {ticket.category.replaceAll("_", " ")}
                    </td>
                    <td className="p-3">{ticket.priority}</td>
                    <td className="p-3">
                      {ticket.status.replaceAll("_", " ")}
                    </td>
                    <td className="p-3">{ticket.createdBy.name}</td>
                    <td>
                      {" "}
                      <Link
                        href={`/dashboard/tickets/${ticket.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {ticket.subject}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              {data.pagination.total} total tickets
            </p>

            <div className="flex items-center gap-3">
              <button
                disabled={filters.page === 1}
                onClick={() =>
                  setFilters((previous) => ({
                    ...previous,
                    page: (previous.page ?? 1) - 1,
                  }))
                }
                className="rounded border px-3 py-2 disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm">
                Page {data.pagination.page} of {data.pagination.totalPages}
              </span>

              <button
                disabled={filters.page === data.pagination.totalPages}
                onClick={() =>
                  setFilters((previous) => ({
                    ...previous,
                    page: (previous.page ?? 1) + 1,
                  }))
                }
                className="rounded border px-3 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
