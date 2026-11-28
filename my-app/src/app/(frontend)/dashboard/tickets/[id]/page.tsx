"use client";

import { useParams } from "next/navigation";
import { useTicket } from "../../../../../../hooks/use-ticket";
import { useStaff } from "../../../../../../hooks/use-staff";
import { useAssignTicket } from "../../../../../../hooks/use-assign-ticket";
import { useState } from "react";
import { useAddComment } from "../../../../../../hooks/use-add-comment";

export default function TicketDetailPage() {
  const params = useParams<{ id: string }>();
  const { data, isLoading, isError } = useTicket(params.id);
  const { data: staffData } = useStaff();
  const assignMutation = useAssignTicket();
  const [assignedToId, setAssignedToId] = useState("");
  const [message, setMessage] = useState("");
  const commentMutation = useAddComment();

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
    <div className="space-y-6 p-6">
      <div>
        <p className="text-sm text-gray-500">{ticket.ticketNumber}</p>
        <h1 className="text-2xl font-bold">{ticket.subject}</h1>
        <p className="mt-2 text-gray-600">{ticket.description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <p>Status: {ticket.status}</p>
        <p>Priority: {ticket.priority}</p>
        <p>Category: {ticket.category}</p>
        <p>Created by: {ticket.createdBy.name}</p>
        <p>Assigned to: {ticket.assignedTo?.name ?? "Unassigned"}</p>
      </div>
      <div className="space-y-3 rounded-lg border p-4">
        <h2 className="font-semibold">Assign Ticket</h2>

        <select
          value={assignedToId}
          onChange={(e) => setAssignedToId(e.target.value)}
          className="w-full rounded-md border p-2"
        >
          <option value="">Select support staff</option>

          {staffData?.staff.map((staff) => (
            <option key={staff.id} value={staff.id}>
              {staff.name} ({staff.email})
            </option>
          ))}
        </select>

        <button
          onClick={() =>
            assignMutation.mutate({
              ticketId: ticket.id,
              assignedToId,
            })
          }
          disabled={!assignedToId || assignMutation.isPending}
          className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {assignMutation.isPending ? "Assigning..." : "Assign Ticket"}
        </button>

        {assignMutation.isError && (
          <p className="text-sm text-red-500">{assignMutation.error.message}</p>
        )}

        {assignMutation.isSuccess && (
          <p className="text-sm text-green-600">
            Ticket assigned successfully.
          </p>
        )}
      </div>
      <div className="space-y-4 rounded-lg border p-4">
        <h2 className="text-lg font-semibold">Add a Comment</h2>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your response..."
          className="w-full rounded-md border p-3"
          rows={4}
        />

        <button
          onClick={handleCommentSubmit}
          disabled={!message.trim() || commentMutation.isPending}
          className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {commentMutation.isPending ? "Sending..." : "Send Comment"}
        </button>

        {commentMutation.isError && (
          <p className="text-sm text-red-500">
            {commentMutation.error.message}
          </p>
        )}
      </div>
      <div className="space-y-4 rounded-lg border p-4">
        <h2 className="text-lg font-semibold">Conversation</h2>

        {ticket.comments?.length === 0 && (
          <p className="text-sm text-gray-500">No comments yet.</p>
        )}

        {ticket.comments?.map(
          (comment: {
            id: string;
            message: string;
            createdAt: string;
            author: { name: string; role: string };
          }) => (
            <div key={comment.id} className="rounded-md bg-gray-50 p-3">
              <div className="flex justify-between gap-2">
                <p className="font-medium">{comment.author.name}</p>
                <p className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleString()}
                </p>
              </div>

              <p className="mt-2 text-sm">{comment.message}</p>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
