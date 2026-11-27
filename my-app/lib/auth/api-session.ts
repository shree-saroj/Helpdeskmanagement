import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import { prisma } from "../prisma";

export async function getApiUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) return null;

  const payload = verifyToken(token);

  if (
    !payload ||
    typeof payload === "string" ||
    !("userId" in payload) ||
    typeof payload.userId !== "string"
  ) {
    return null;
  }

  return prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
}
