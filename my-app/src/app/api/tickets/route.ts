import { NextRequest, NextResponse } from "next/server";
import { getApiUser } from "../../../../lib/auth/api-session";
import { createdTicketUseCase } from "@/application/ticket/create-ticket";
import { ticketListQuerySchema } from "../../../../lib/validations/ticket";
import { prisma } from "../../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== "CUSTOMER") {
      return NextResponse.json(
        { message: "Only customers can create tickets" },
        { status: 403 },
      );
    }

    const body: unknown = await request.json();

    const ticket = await createdTicketUseCase(body, user.id);

    return NextResponse.json(
      { message: "Ticket created successfully", ticket },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Invalid JSON body" },
        { status: 400 },
      );
    }

    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { message: "Invalid ticket data", errors: error.message },
        { status: 400 },
      );
    }

    console.error("Create ticket error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json({ message: "unauthorized" }, { status: 401 });
    }

    const params = new URL(request.url).searchParams;

    const parsed = ticketListQuerySchema.safeParse(
      Object.fromEntries(params.entries()),
    );

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Invalid query parameters",
          errors: parsed.error.issues,
        },
        { status: 400 },
      );
    }

    const {
      page,
      limit,
      search,
      status,
      category,
      priority,
      fromDate,
      toDate,
    } = parsed.data;

    const where = {
      ...(user.role === "CUSTOMER" ? { createdById: user.id } : {}),
      ...(status ? { status } : {}),
      ...(category ? { category } : {}),
      ...(priority ? { priority } : {}),
      ...(search
        ? {
            OR: [
              { subject: { contains: search } },
              { ticketNumber: { contains: search } },
            ],
          }
        : {}),
      ...(fromDate || toDate
        ? {
            createdAt: {
              ...(fromDate
                ? { gte: new Date(`${fromDate}T00:00:00.000Z`) }
                : {}),
              ...(toDate
                ? {
                    lt: new Date(
                      new Date(`${toDate}T00:00:00.000Z`).getTime() +
                        24 * 60 * 60 * 1000,
                    ),
                  }
                : {}),
            },
          }
        : {}),
    };

    const [tickets, total] = await Promise.all([
      prisma.ticket.findMany({
        where,
        include: {
          createdBy: {
            select: { id: true, name: true, email: true },
          },
          assignedTo: {
            select: { id: true, name: true, email: true },
          },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.ticket.count({ where }),
    ]);
    return NextResponse.json({
      tickets,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get tickets error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
