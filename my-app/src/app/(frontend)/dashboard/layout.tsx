
import { Suspense } from "react";
import { connection } from "next/server";
import { requireUser } from "../../../../lib/auth/session";
import DashboardShell from "../../../../components/dashboard/dashboard-shell";

type Props = {
  children: React.ReactNode;
};

async function AuthenticatedDashboard({ children }: Props) {
  await connection();
  await requireUser();

  return <DashboardShell>{children}</DashboardShell>;
}

export default function DashboardLayout({ children }: Props) {
  return (
    <Suspense fallback={<div className="p-8">Loading dashboard...</div>}>
      <AuthenticatedDashboard>
        {children}
      </AuthenticatedDashboard>
    </Suspense>
  );
}
