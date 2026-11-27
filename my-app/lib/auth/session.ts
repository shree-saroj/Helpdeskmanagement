import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "./jwt";
import { prisma } from "../prisma";

export async function requireUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const payload = verifyToken(token);

  if (
    !payload ||
    typeof payload === "string" ||
    !("userId" in payload) ||
    typeof payload.userId !== "string"
  ) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
  if (!user) {
    redirect("/login");
  }

  return user;
}
