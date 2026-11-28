import { loadEnvConfig } from "@next/env";
import { hashPassword } from "../lib/auth/password";

async function main() {
  loadEnvConfig(process.cwd());

  const { prisma } = await import("../lib/prisma");

  const passwordHash = await hashPassword("Staff@123");

  const staff = await prisma.user.upsert({
    where: {
      email: "staff@helpdesk.com",
    },
    update: {},
    create: {
      name: "Support Staff",
      email: "staff@helpdesk.com",
      passwordHash,
      role: "SUPPORT_STAFF",
    },
  });

  console.log("Support staff created:", staff.email);

  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});