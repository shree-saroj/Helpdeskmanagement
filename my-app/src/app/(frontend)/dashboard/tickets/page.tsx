"use client";

import { useState } from "react";
import Link from "next/link";
import { TicketFilters } from "../../../../../lib/api/tickets";
import { useTickets } from "../../../../../hooks/use-ticket";
import { useTicketUIStore } from "../../../../../store/ticket-ui-store";
import { SquareArrowRightExit } from "lucide-react";

export default function TicketsPage() {
  const [filters, setFilters] = useState<TicketFilters>({
    page: 1,
    limit: 10,
  });

  const { data, isPending, isError, error } = useTickets(filters);

  const { showFilters, toggleFilters } = useTicketUIStore();
  function updateFilter(key: keyof TicketFilters, value: string) {
    setFilters((previous) => ({
      ...previous,
      [key]: value || undefined,
      page: 1,
    }));
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-black">
              Support Tickets
            </h1>
            <p className="mt-1 text-sm text-black/60">
              Manage and track your support requests.
            </p>
          </div>

          <Link
            href="/dashboard/tickets/new"
            className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            + New Ticket
          </Link>
        </div>

        {/* Search & Filters */}
        <section
          aria-label="Ticket filters"
          className="space-y-4 rounded-lg border border-black/15 bg-blue-500/5 p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              placeholder="Search ticket number or subject"
              value={filters.search ?? ""}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="w-full flex-1 rounded-md border border-black/20 bg-white px-3.5 py-2 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
            />

            <button
              type="button"
              onClick={toggleFilters}
              className="whitespace-nowrap rounded-md border border-black/20 bg-white px-3.5 py-2 text-sm font-medium text-black transition hover:bg-blue-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 gap-3 border-t border-black/10 pt-4 sm:grid-cols-2 lg:grid-cols-5">
              <select
                value={filters.status ?? ""}
                onChange={(e) => updateFilter("status", e.target.value)}
                className="rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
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
                className="rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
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
                className="rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              >
                <option value="">All Categories</option>
                <option value="SOFTWARE">Software</option>
                <option value="HARDWARE">Hardware</option>
                <option value="BILLING">Billing</option>
                <option value="TECHNICAL_SUPPORT">Technical Support</option>
                <option value="OTHERS">Others</option>
              </select>

              <input
                type="date"
                aria-label="From date"
                value={filters.fromDate ?? ""}
                onChange={(e) => updateFilter("fromDate", e.target.value)}
                className="rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              />

              <input
                type="date"
                aria-label="To date"
                value={filters.toDate ?? ""}
                min={filters.fromDate}
                onChange={(e) => updateFilter("toDate", e.target.value)}
                className="rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              />
            </div>
          )}
        </section>

        {/* Loading State */}
        {isPending && (
          <div className="rounded-lg border border-black/15 bg-blue-500/5 p-6 text-sm text-black/70">
            Loading tickets...
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="rounded-lg border border-black/20 bg-blue-500/10 p-5 text-sm font-medium text-black">
            {error.message}
          </div>
        )}

        {/* Empty State */}
        {!isPending && !isError && data?.tickets.length === 0 && (
          <div className="rounded-lg border border-black/15 bg-blue-500/5 p-8 text-center text-sm text-black/60">
            No tickets found.
          </div>
        )}

        {/* Tickets Table & Pagination */}
        {data && data.tickets.length > 0 && (
          <>
            <div className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/15 bg-blue-500/10 text-xs font-semibold uppercase tracking-wider text-black/70">
                      <th className="px-4 py-3">Ticket</th>
                      <th className="px-4 py-3">Subject</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Priority</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Created By</th>
                      <th className="px-4 py-3">Assigned Staff</th>
                      <th className="px-4 py-3">Created At</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-black/10">
                    {data.tickets.map((ticket) => (
                      <tr
                        key={ticket.id}
                        className="transition-colors hover:bg-blue-500/5"
                      >
                        <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-medium text-black/80">
                          {ticket.ticketNumber}
                        </td>
                        <td className="max-w-xs truncate px-4 py-3.5 font-medium text-black">
                          {ticket.subject}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-black/75">
                          {ticket.category.replaceAll("_", " ")}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span className="inline-flex rounded-md border border-blue-500/20 bg-blue-500/5 px-2 py-0.5 text-xs font-medium text-black">
                            {ticket.priority.replaceAll("_", " ")}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span className="inline-flex rounded-full border border-black/20 bg-white px-2.5 py-0.5 text-xs font-medium text-black">
                            {ticket.status.replaceAll("_", " ")}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-black/75">
                          {ticket.createdBy.name}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-black/75">
                          {ticket.assignedTo?.name ?? "Unassigned"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-black/60 tabular-nums">
                          {new Date(ticket.createdAt).toLocaleDateString()}
                        </td>
                        <td className="whitespace-nowrap px-4 pl-7 items-center text-center py-3.5 text-xs text-black/60 tabular-nums">
                          <Link href={`/dashboard/tickets/${ticket.id}`}
                          title="View" className="">
                            <SquareArrowRightExit className="hover:text-black " />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-col items-center justify-between gap-3 rounded-lg border border-black/10 bg-blue-500/5 px-4 py-3 sm:flex-row">
              <p className="text-sm text-black/65 tabular-nums">
                {data.pagination.total} total tickets
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={filters.page === 1}
                  onClick={() =>
                    setFilters((previous) => ({
                      ...previous,
                      page: (previous.page ?? 1) - 1,
                    }))
                  }
                  className="rounded-md border border-black/20 bg-white px-3 py-1.5 text-xs font-medium text-black transition hover:bg-blue-500/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  Previous
                </button>

                <span className="text-xs font-medium text-black/75 tabular-nums">
                  Page {data.pagination.page} of {data.pagination.totalPages}
                </span>

                <button
                  type="button"
                  disabled={filters.page === data.pagination.totalPages}
                  onClick={() =>
                    setFilters((previous) => ({
                      ...previous,
                      page: (previous.page ?? 1) + 1,
                    }))
                  }
                  className="rounded-md border border-black/20 bg-white px-3 py-1.5 text-xs font-medium text-black transition hover:bg-blue-500/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
