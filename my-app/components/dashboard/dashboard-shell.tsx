"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTicketUIStore } from "../../store/ticket-ui-store";
import { useLogout } from "../../hooks/use-logout";
import {
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  Ticket,
  type LucideIcon,
} from "lucide-react";

type Props = {
  children: React.ReactNode;
};

type NavItem = {
  name: string;
  href: string;
  icon?: LucideIcon;
  children?: { name: string; href: string }[];
};

const navigation: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    name: "Tickets",
    href: "/dashboard/tickets",
    icon: Ticket,
    children: [
      { name: "All Tickets", href: "/dashboard/tickets" },
      { name: "New Ticket", href: "/dashboard/tickets/new" },
    ],
  },
];

export default function DashboardShell({ children }: Props) {
  const {
    sidebarOpen,
    toggleSidebar,
    closeSidebar,
    ticketAccordionOpen,
    toggleTicketsAccordion,
    openTicketsAccordion,
  } = useTicketUIStore();

  const pathname = usePathname();
  const { mutate: logout, isPending } = useLogout();

  const isTicketsRoute = pathname.startsWith("/dashboard/tickets");

  useEffect(() => {
    if (isTicketsRoute) {
      openTicketsAccordion();
    }
  }, [isTicketsRoute, openTicketsAccordion]);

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
        className={`fixed inset-y-0 left-0 z-50 flex w-full flex-col justify-between border-r border-black/15 bg-white p-5 shadow-lg transition-transform md:w-64 md:translate-x-0 md:bg-blue-500/5 md:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="mb-10 flex justify-between border-b border-black/10 pb-5">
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

            <div>
              <button
                type="button"
                onClick={() => toggleSidebar()}
                className="cursor-pointer rounded-md border border-black/20 bg-white px-2 py-1 text-xs font-medium text-black transition hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:hidden"
                aria-label="Close navigation"
              >
                <X />
              </button>
            </div>
          </div>

          <nav aria-label="Primary navigation" className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;

              if (item.children) {
                const parentActive = pathname.startsWith(item.href);

                return (
                  <div key={item.name} className="space-y-1">
                    <button
                      type="button"
                      onClick={toggleTicketsAccordion}
                      aria-expanded={ticketAccordionOpen}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-md border px-3.5 py-2.5 text-sm transition ${
                        parentActive
                          ? "border-blue-500/25 bg-blue-500/10 font-semibold text-black"
                          : "border-transparent font-medium text-black/75 hover:border-black/10 hover:bg-blue-500/5 hover:text-black"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {Icon && <Icon className="h-4 w-4 shrink-0" />}
                        <span>{item.name}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-black/60 transition-transform duration-200 ${
                          ticketAccordionOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {ticketAccordionOpen && (
                      <div className="ml-3 space-y-1 border-l border-black/15 pl-3">
                        {item.children.map((subItem) => {
                          const subActive = pathname === subItem.href;

                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={() => closeSidebar()}
                              className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition ${
                                subActive
                                  ? "bg-blue-500/10 font-semibold text-black"
                                  : "font-medium text-black/70 hover:bg-blue-500/5 hover:text-black"
                              }`}
                            >
                              <span>{subItem.name}</span>
                              {subActive && (
                                <span className="h-1.5 w-1.5 rounded-full bg-black" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const active = pathname === item.href;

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
                  <span className="flex items-center gap-2.5">
                    {Icon && <Icon className="h-4 w-4 shrink-0" />}
                    <span>{item.name}</span>
                  </span>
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
            className="text-md w-full cursor-pointer rounded-md border border-black/20 bg-red-200 px-4 py-2 font-semibold tracking-wide text-black transition hover:bg-red-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:cursor-not-allowed disabled:opacity-50"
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
              className="cursor-pointer rounded-md border border-black/20 bg-white px-2 py-1 text-xs font-medium text-black transition hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black md:hidden"
              aria-label="Open navigation"
            >
              <Menu />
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