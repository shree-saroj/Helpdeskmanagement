import { NextResponse } from "next/server";
import { getApiUser } from "../../../../lib/auth/api-session";
import { prisma } from "../../../../lib/prisma";


export async function GET() {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (user.role !== "SUPPORT_STAFF") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const staff = await prisma.user.findMany({
      where: { role: "SUPPORT_STAFF" },
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ staff });
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch support staff" },
      { status: 500 }
    );
  }
}