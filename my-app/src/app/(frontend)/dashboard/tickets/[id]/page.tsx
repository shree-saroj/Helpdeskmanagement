"use client";

import { useParams } from "next/navigation";
import { useTicket } from "../../../../../../hooks/use-ticket";
import { useStaff } from "../../../../../../hooks/use-staff";
import { useAssignTicket } from "../../../../../../hooks/use-assign-ticket";
import { useState } from "react";
import { useAddComment } from "../../../../../../hooks/use-add-comment";
import { useUpdateTicket } from "../../../../../../hooks/use-update-ticket";

export default function TicketDetailPage() {
  const params = useParams<{ id: string }>();
  const { data, isLoading, isError } = useTicket(params.id);
  const { data: staffData } = useStaff();
  const assignMutation = useAssignTicket();
  const [assignedToId, setAssignedToId] = useState("");
  const [message, setMessage] = useState("");
  const commentMutation = useAddComment();
  const updateMutation = useUpdateTicket();

  function handleCommentSubmit() {
    if (!message.trim()) return;

    commentMutation.mutate(
      { ticketId: ticket.id, message },
      {
        onSuccess: () => setMessage(""),
      },
    );
  }
  if (isLoading) {
    return <p className="p-6">Loading ticket...</p>;
  }

  if (isError || !data?.ticket) {
    return <p className="p-6">Failed to load ticket.</p>;
  }

  const ticket = data.ticket;

return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
        {/* Ticket Header */}
        <header className="border-b border-black/10 pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-black">
              {ticket.ticketNumber}
            </span>
            <span className="rounded-full border border-black/20 bg-white px-2.5 py-0.5 text-xs font-medium text-black">
              {ticket.status.replaceAll("_", " ")}
            </span>
            <span className="rounded-md border border-blue-500/20 bg-blue-500/5 px-2.5 py-0.5 text-xs font-medium text-black/80">
              {ticket.priority.replaceAll("_", " ")}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-black">
            {ticket.subject}
          </h1>

          <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-black/75">
            {ticket.description}
          </p>
        </header>

        {/* Two-Column Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column: Metadata, Conversation & Activity */}
          <div className="space-y-6 lg:col-span-2">
            {/* Ticket Metadata */}
            <section className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="border-b border-black/10 bg-blue-500/10 px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-black/70">
                  Ticket Summary
                </h2>
              </div>

              <dl className="grid grid-cols-1 gap-4 p-5 text-sm sm:grid-cols-2">
                <div className="rounded-md border border-black/10 bg-blue-500/5 p-3">
                  <dt className="text-xs text-black/55">Status</dt>
                  <dd className="mt-1 font-medium text-black">
                    {ticket.status.replaceAll("_", " ")}
                  </dd>
                </div>

                <div className="rounded-md border border-black/10 bg-blue-500/5 p-3">
                  <dt className="text-xs text-black/55">Priority</dt>
                  <dd className="mt-1 font-medium text-black">
                    {ticket.priority.replaceAll("_", " ")}
                  </dd>
                </div>

                <div className="rounded-md border border-black/10 bg-blue-500/5 p-3">
                  <dt className="text-xs text-black/55">Category</dt>
                  <dd className="mt-1 font-medium text-black">
                    {ticket.category.replaceAll("_", " ")}
                  </dd>
                </div>

                <div className="rounded-md border border-black/10 bg-blue-500/5 p-3">
                  <dt className="text-xs text-black/55">Created By</dt>
                  <dd className="mt-1 font-medium text-black">
                    {ticket.createdBy.name}
                  </dd>
                </div>

                <div className="rounded-md border border-black/10 bg-blue-500/5 p-3 sm:col-span-2">
                  <dt className="text-xs text-black/55">Assigned To</dt>
                  <dd className="mt-1 font-medium text-black">
                    {ticket.assignedTo?.name ?? "Unassigned"}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Conversation */}
            <section className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="border-b border-black/10 bg-blue-500/10 px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-black/70">
                  Conversation
                </h2>
              </div>

              <div className="space-y-3 p-5">
                {ticket.comments?.length === 0 && (
                  <div className="rounded-md border border-black/10 bg-blue-500/5 px-4 py-6 text-center text-sm text-black/60">
                    No comments yet.
                  </div>
                )}

                {ticket.comments?.map(
                  (comment: {
                    id: string;
                    message: string;
                    createdAt: string;
                    author: { name: string; role: string };
                  }) => (
                    <div
                      key={comment.id}
                      className="rounded-md border border-black/10 bg-blue-500/5 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-black">
                            {comment.author.name}
                          </p>
                          <span className="rounded border border-black/15 bg-white px-2 py-0.5 text-xs font-medium text-black/65">
                            {comment.author.role.replaceAll("_", " ")}
                          </span>
                        </div>
                        <p className="text-xs text-black/50">
                          {new Date(comment.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-black/85">
                        {comment.message}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </section>

            {/* Add Comment */}
            <section className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="border-b border-black/10 bg-blue-500/10 px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-black/70">
                  Add a Comment
                </h2>
              </div>

              <div className="space-y-3 p-5">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your response..."
                  className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
                  rows={4}
                />

                <button
                  type="button"
                  onClick={handleCommentSubmit}
                  disabled={!message.trim() || commentMutation.isPending}
                  className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                >
                  {commentMutation.isPending ? "Sending..." : "Send Comment"}
                </button>

                {commentMutation.isError && (
                  <p className="rounded-md border border-black/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-black">
                    {commentMutation.error.message}
                  </p>
                )}
              </div>
            </section>

            {/* Activity History */}
            <section className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="border-b border-black/10 bg-blue-500/10 px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-black/70">
                  Activity History
                </h2>
              </div>

              <div className="p-5">
                {ticket.activities?.length === 0 && (
                  <p className="text-sm text-black/60">
                    No activity recorded yet.
                  </p>
                )}

                <div className="divide-y divide-black/10">
                  {ticket.activities?.map(
                    (activity: {
                      id: string;
                      type: string;
                      oldValue: string | null;
                      newValue: string | null;
                      createdAt: string;
                      actor: { name: string };
                    }) => (
                      <div
                        key={activity.id}
                        className="border-l-2 border-blue-500/30 py-3 pl-4 first:pt-1 last:pb-1"
                      >
                        <p className="text-sm font-semibold text-black">
                          {activity.type.replaceAll("_", " ")}
                        </p>

                        <p className="mt-0.5 text-sm text-black/70">
                          By {activity.actor.name}
                        </p>

                        {activity.oldValue && (
                          <p className="mt-1 text-xs text-black/60">
                            Previous: {activity.oldValue}
                          </p>
                        )}

                        {activity.newValue && (
                          <p className="text-xs text-black/60">
                            New: {activity.newValue}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-black/50">
                          {new Date(activity.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Manage Ticket & Assign Ticket */}
          <aside className="space-y-6">
            {/* Manage Tickets */}
            <section className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="border-b border-black/10 bg-blue-500/10 px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-black/70">
                  Manage Tickets
                </h2>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75">
                    Status
                  </label>
                  <select
                    value={ticket.status}
                    onChange={(e) =>
                      updateMutation.mutate({
                        ticketId: ticket.id,
                        data: { status: e.target.value },
                      })
                    }
                    disabled={updateMutation.isPending}
                    className="w-full rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15 disabled:opacity-50"
                  >
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75">
                    Priority
                  </label>
                  <select
                    value={ticket.priority}
                    onChange={(e) =>
                      updateMutation.mutate({
                        ticketId: ticket.id,
                        data: { priority: e.target.value },
                      })
                    }
                    disabled={updateMutation.isPending}
                    className="w-full rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15 disabled:opacity-50"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>

                {updateMutation.isError && (
                  <p className="rounded-md border border-black/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-black">
                    {updateMutation.error.message}
                  </p>
                )}

                {updateMutation.isSuccess && (
                  <p className="rounded-md border border-black/15 bg-blue-500/5 px-3 py-2 text-xs font-medium text-black">
                    Ticket Updated Successfully
                  </p>
                )}
              </div>
            </section>

            {/* Assign Ticket */}
            <section className="overflow-hidden rounded-lg border border-black/15 bg-white">
              <div className="border-b border-black/10 bg-blue-500/10 px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-black/70">
                  Assign Ticket
                </h2>
              </div>

              <div className="space-y-3 p-5">
                <select
                  value={assignedToId}
                  onChange={(e) => setAssignedToId(e.target.value)}
                  className="w-full rounded-md border border-black/20 bg-white px-3 py-2 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
                >
                  <option value="">Select support staff</option>

                  {staffData?.staff.map((staff) => (
                    <option key={staff.id} value={staff.id}>
                      {staff.name} ({staff.email})
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() =>
                    assignMutation.mutate({
                      ticketId: ticket.id,
                      assignedToId,
                    })
                  }
                  disabled={!assignedToId || assignMutation.isPending}
                  className="w-full rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                >
                  {assignMutation.isPending ? "Assigning..." : "Assign Ticket"}
                </button>

                {assignMutation.isError && (
                  <p className="rounded-md border border-black/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-black">
                    {assignMutation.error.message}
                  </p>
                )}

                {assignMutation.isSuccess && (
                  <p className="rounded-md border border-black/15 bg-blue-500/5 px-3 py-2 text-xs font-medium text-black">
                    Ticket assigned successfully.
                  </p>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
