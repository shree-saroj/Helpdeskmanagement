"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCreateTicket } from "../../../../../../hooks/use-create-ticket";
import { CreateTicketInput } from "../../../../../../lib/validations/ticket";
import Link from "next/link";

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
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto min-w-fit px-6 py-10">
        <div className="mb-8 flex items-center justify-between border-b border-black/10 pb-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-black">
              Create Support Ticket
            </h1>
            <p className="mt-1 text-sm text-black/60">
              Submit a request and our support team will follow up.
            </p>
          </div>
          <Link
            href="/dashboard/tickets"
            className="rounded-md border border-black/20 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            Back to Tickets
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-lg border border-black/15 bg-white p-6"
        >
          <div className="rounded-md border border-blue-500/20 bg-blue-500/5 p-4">
            <label
              htmlFor="ticket-subject"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
            >
              Subject
            </label>
            <input
              id="ticket-subject"
              required
              minLength={5}
              maxLength={150}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              placeholder="Briefly describe your issue"
            />
            <p className="mt-1.5 text-xs text-black/55">
              5 to 150 characters
            </p>
          </div>

          <div className="rounded-md border border-black/10 bg-white p-4">
            <label
              htmlFor="ticket-description"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
            >
              Description
            </label>
            <textarea
              id="ticket-description"
              required
              minLength={10}
              maxLength={5000}
              rows={5}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/40 transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              placeholder="Explain your issue in detail, including steps to reproduce if applicable"
            />
            <p className="mt-1.5 text-xs text-black/55">
              Minimum 10 characters
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-md border border-blue-500/20 bg-blue-500/5 p-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ticket-category"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Category
              </label>
              <select
                id="ticket-category"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as CreateTicketInput["category"],
                  })
                }
                className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              >
                <option value="SOFTWARE">Software</option>
                <option value="HARDWARE">Hardware</option>
                <option value="BILLING">Billing</option>
                <option value="TECHNICAL_SUPPORT">Technical Support</option>
                <option value="OTHERS">Others</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="ticket-priority"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-black/75"
              >
                Priority
              </label>
              <select
                id="ticket-priority"
                value={form.priority}
                onChange={(e) =>
                  setForm({
                    ...form,
                    priority: e.target.value as CreateTicketInput["priority"],
                  })
                }
                className="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/15"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-md border border-black/25 bg-blue-500/10 px-3.5 py-2.5 text-sm font-medium text-black"
            >
              {error.message}
            </div>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              {isPending ? "Creating ticket..." : "Submit Ticket"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
