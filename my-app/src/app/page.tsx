import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Headset,
  LayoutDashboard,
  MessageSquare,
  Search,
  ShieldCheck,
  Ticket,
  Users,
 
} from "lucide-react";

const features = [
  {
    icon: Ticket,
    title: "Ticket Management",
    description:
      "Create, organize, assign, and track support tickets from one central workspace.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Keep customers and support staff connected throughout the resolution process.",
  },
  {
    icon: Clock3,
    title: "Track Progress",
    description:
      "Follow every ticket through its lifecycle with clear statuses and activity history.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Keep customer and support staff operations separate with controlled access.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create a ticket",
    description:
      "Describe your issue, choose a category, and submit a support request.",
  },
  {
    number: "02",
    title: "Get support",
    description:
      "A support staff member reviews your request and works on a solution.",
  },
  {
    number: "03",
    title: "Track resolution",
    description:
      "Follow updates, respond to comments, and see when your issue is resolved.",
  },
];

const previewStats = [
  { label: "Total", value: "128", emphasis: "text-black" },
  { label: "Open", value: "24", emphasis: "text-black" },
  { label: "In progress", value: "18", emphasis: "text-black/80" },
  { label: "Resolved", value: "86", emphasis: "text-black/70" },
];

const previewTickets = [
  {
    id: "HD-1048",
    title: "Unable to access my account",
    status: "Open",
    pill: "border-blue-500/25 bg-blue-500/10 text-black",
  },
  {
    id: "HD-1047",
    title: "Payment confirmation issue",
    status: "In progress",
    pill: "border-black bg-black text-white",
  },
  {
    id: "HD-1046",
    title: "Software installation request",
    status: "Resolved",
    pill: "border-black/20 bg-white text-black/75",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen scroll-smooth overflow-x-hidden bg-white text-black">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-black/15 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
              <Headset size={21} />
            </div>
            <span className="text-xl font-bold tracking-tight text-black">
              HelpDesk
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-black/65 md:flex">
            <a href="#features" className="transition hover:text-black">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-black">
              How it works
            </a>
            <a href="#about" className="transition hover:text-black">
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-blue-500/5 sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-black/85"
            >
              Get started
              <ArrowRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div> 

            <h1 className="max-w-2xl text-5xl leading-[1.12] font-bold tracking-tight text-black sm:text-6xl">
              Support that keeps your team{" "}
              <span className="underline decoration-blue-500/40 decoration-4 underline-offset-4">
                moving forward.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-black/65">
              Manage customer requests, organize support tickets, and keep
              every conversation on track — all from one simple workspace.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-black/85"
              >
                Create an account
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-black/20 bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-blue-500/5"
              >
                Sign in
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-black/60">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-black" />
                Easy ticket tracking
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-black" />
                Organized support
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-2xl border border-black/15 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-black/10 bg-blue-500/10 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white">
                    <LayoutDashboard size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-black">
                      Support Dashboard
                    </p>
                    <p className="text-xs text-black/60">Ticket overview</p>
                  </div>
                </div>
                <span className="rounded-full border border-blue-500/25 bg-white px-3 py-1 text-xs font-semibold text-black">
                  Live overview
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">
                {previewStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-black/10 bg-blue-500/5 p-3"
                  >
                    <p className="text-xs text-black/60">{stat.label}</p>
                    <p className={`mt-2 text-2xl font-bold ${stat.emphasis}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="px-5 pb-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-black">
                    Recent tickets
                  </p>
                  <Link
                    href="/login"
                    className="text-xs font-semibold text-black underline hover:text-black/70"
                  >
                    View all
                  </Link>
                </div>

                <div className="mb-3 flex items-center gap-2 rounded-lg border border-black/15 bg-white px-3 py-2 text-xs text-black/45">
                  <Search size={14} />
                  <span>Search tickets...</span>
                </div>

                <div className="space-y-2">
                  {previewTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white p-3 transition hover:bg-blue-500/5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/5 text-black">
                          <MessageSquare size={17} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-semibold text-black/60">
                            {ticket.id}
                          </p>
                          <p className="truncate text-sm font-medium text-black">
                            {ticket.title}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${ticket.pill}`}
                      >
                        {ticket.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-black/15 bg-blue-500/5 p-4 sm:absolute sm:-bottom-6 sm:-left-5 sm:mt-0 sm:bg-white sm:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-black">Issue resolved</p>
                <p className="text-xs text-black/60">
                  Support workflow completed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-y border-black/10 bg-blue-500/5 py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-widest text-black/65 uppercase">
              Everything in one place
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-black sm:text-4xl">
              Support management made straightforward
            </h2>
            <p className="mt-5 leading-7 text-black/65">
              The tools you need to organize requests, coordinate your team,
              and keep customers informed.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-black/15 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-500/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-black">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-black">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-black/65">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-widest text-black/65 uppercase">
              Simple workflow
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-black sm:text-4xl">
              From request to resolution
            </h2>
            <p className="mt-5 leading-7 text-black/65">
              A clear process that helps customers get support and staff
              manage every request efficiently.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-lg font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mt-6 text-xl font-bold text-black">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-black/65">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <div className="absolute top-7 left-[calc(50%+55px)] hidden h-px w-[calc(100%-110px)] border-t border-dashed border-black/20 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-black/15 bg-black px-8 py-16 text-center text-white sm:px-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white">
            <Headset size={26} />
          </div>
          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to organize your support workflow?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">
            Get started with a more organized way to manage customer requests
            and support conversations.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500/30"
          >
            Get started today
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/15 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
              <Headset size={17} />
            </div>
            <span className="font-bold text-black">HelpDesk</span>
          </Link>

          <p className="text-center text-sm text-black/60">
            © 2026 HelpDesk Management System. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm font-medium text-black/65">
            <Link href="/login" className="transition hover:text-black">
              Login
            </Link>
            <Link href="/register" className="transition hover:text-black">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}