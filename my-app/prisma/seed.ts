
import { loadEnvConfig } from "@next/env";
import { hashPassword } from "../lib/auth/password";

async function main() {
  loadEnvConfig(process.cwd());

  const { prisma } = await import("../lib/prisma");

  try {
    const customerPassword = await hashPassword("Customer@123");
    const staffPassword = await hashPassword("Staff@123");

    const customer = await prisma.user.upsert({
      where: { email: "customer@helpdesk.com" },
      update: {},
      create: {
        name: "Demo Customer",
        email: "customer@helpdesk.com",
        passwordHash: customerPassword,
        role: "CUSTOMER",
      },
    });

    const staff = await prisma.user.upsert({
      where: { email: "staff@helpdesk.com" },
      update: {},
      create: {
        name: "Support Staff",
        email: "staff@helpdesk.com",
        passwordHash: staffPassword,
        role: "SUPPORT_STAFF",
      },
    });

    console.log("Demo accounts created:");
    console.log("Customer:", customer.email);
    console.log("Support Staff:", staff.email);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Seed error:", error);
  process.exit(1);
});
