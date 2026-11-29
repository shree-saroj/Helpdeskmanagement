"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTicketUIStore } from "../../store/ticket-ui-store";
import { useLogout } from "../../hooks/use-logout";
import { Menu, X } from "lucide-react";

type Props = {
  children: React.ReactNode;
};

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Tickets", href: "/dashboard/tickets" },
  { name: "New Ticket", href: "/dashboard/tickets/new" },
];

export default function DashboardShell({ children }: Props) {
  const { sidebarOpen, toggleSidebar, closeSidebar } = useTicketUIStore();
  const pathname = usePathname();
  const { mutate: logout, isPending } = useLogout();

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => closeSidebar()}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex md:w-64 w-full flex-col justify-between border-r border-black/15 bg-white p-5 shadow-lg transition-transform md:bg-blue-500/5 md:shadow-none md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="mb-10 border-b border-black/10 pb-5 flex justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-black text-xs font-bold text-white">
                  HD
                </span>

                <h2 className="text-xl font-semibold tracking-tight text-black">
                  HelpDesk
                </h2>
              </div>
              <p className="mt-1.5 text-xs text-black/60">Management System</p>
            </div>

            <div className="">
              {" "}
              <button
                type="button"
                onClick={() => toggleSidebar()}
                className="rounded-md border border-black/20 bg-white px-2 py-1 text-xs font-medium text-black transition hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:hidden
              cursor-pointer
              "
                aria-label="Open navigation"
              >
                <X />{" "}
              </button>
            </div>
          </div>

          <nav aria-label="Primary navigation" className="space-y-1.5">
            {navigation.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => closeSidebar()}
                  className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-sm transition ${
                    active
                      ? "border-blue-500/25 bg-blue-500/10 font-semibold text-black"
                      : "border-transparent font-medium text-black/75 hover:border-black/10 hover:bg-blue-500/5 hover:text-black"
                  }`}
                >
                  <span>{item.name}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-black" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-black/10 pt-4">
          <button
            type="button"
            onClick={() => logout()}
            disabled={isPending}
            className="w-full rounded-md border border-black/20 bg-red-200 px-4 py-2   text-black  text-md font-semibold transition hover:bg-red-600 hover:*: hover:text-white tracking-wide
            cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            {isPending ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen md:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-black/15 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggleSidebar()}
              className="rounded-md border border-black/20 bg-white px-2 py-1 text-xs font-medium text-black transition hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:hidden
              cursor-pointer
              "
              aria-label="Open navigation"
            >
              <Menu />{" "}
            </button>

            <h1 className="text-sm font-semibold tracking-tight text-black sm:text-base">
              Help Desk Portal
            </h1>
          </div>
        </header>

        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
