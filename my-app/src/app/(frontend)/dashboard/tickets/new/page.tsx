"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCreateTicket } from "../../../../../../hooks/use-create-ticket";
import { CreateTicketInput } from "../../../../../../lib/validations/ticket";

export default function NewTicketPage() {
  const router = useRouter();
  const { mutate, isPending, error } = useCreateTicket();

  const [form, setForm] = useState<CreateTicketInput>({
    subject: "",
    description: "",
    category: "SOFTWARE",
    priority: "MEDIUM",
  });

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    mutate(form, {
      onSuccess: () => {
        router.push("/dashboard/tickets");
      },
    });
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Create Support Ticket</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">Subject</label>
          <input
            required
            minLength={5}
            maxLength={150}
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full rounded-lg border p-3"
            placeholder="Briefly describe your issue"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>
          <textarea
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-lg border p-3"
            placeholder="Explain your issue in detail"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Category</label>
          <select
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value as CreateTicketInput["category"],
              })
            }
            className="w-full rounded-lg border p-3"
          >
            <option value="SOFTWARE">Software</option>
            <option value="HARDWARE">Hardware</option>
            <option value="BILLING">Billing</option>
            <option value="TECHNICAL_SUPPORT">Technical Support</option>
            <option value="OTHERS">Others</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Priority</label>
          <select
            value={form.priority}
            onChange={(e) =>
              setForm({
                ...form,
                priority: e.target.value as CreateTicketInput["priority"],
              })
            }
            className="w-full rounded-lg border p-3"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error.message}</p>}

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? "Creating ticket..." : "Submit Ticket"}
        </button>
      </form>
    </main>
  );
}
