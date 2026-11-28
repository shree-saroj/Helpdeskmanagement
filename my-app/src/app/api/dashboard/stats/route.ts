import { NextResponse } from "next/server";
import { getApiUser } from "../../../../../lib/auth/api-session";
import { prisma } from "../../../../../lib/prisma";

export async function GET() {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const where = user.role === "CUSTOMER" ? { createdById: user.id } : {};

    const [
      total,
      open,
      inProgress,
      resolved,
      closed,
      highPriority,
      recentTickets,
    ] = await Promise.all([
      prisma.ticket.count({ where }),
      prisma.ticket.count({ where: { ...where, status: "OPEN" } }),
      prisma.ticket.count({ where: { ...where, status: "IN_PROGRESS" } }),
      prisma.ticket.count({ where: { ...where, status: "RESOLVED" } }),
      prisma.ticket.count({ where: { ...where, status: "CLOSED" } }),
      prisma.ticket.count({
        where: {
          ...where,
          priority: { in: ["HIGH", "CRITICAL"] },
        },
      }),
      prisma.ticket.findMany({
        where,
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          createdBy: {
            select: { name: true },
          },
        },
      }),
    ]);
    return NextResponse.json({
      stats: {
        total,
        open,
        inProgress,
        resolved,
        closed,
        highPriority,
      },
      recentTickets,
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch dashboard statistics" },
      { status: 500 },
    );
  }
}
