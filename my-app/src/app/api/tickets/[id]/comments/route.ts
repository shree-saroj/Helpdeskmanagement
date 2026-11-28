
import { NextResponse } from "next/server";
import { getApiUser } from "../../../../../../lib/auth/api-session";
import { createCommentSchema } from "../../../../../../lib/validations/ticket";
import { prisma } from "../../../../../../lib/prisma";


type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  request: Request,
  { params }: RouteContext
) {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body: unknown = await request.json();
    const parsed = createCommentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Invalid comment", errors: parsed.error.issues },
        { status: 400 }
      );
    }

    const ticket = await prisma.ticket.findUnique({
      where: { id },
      select: { id: true, createdById: true, status: true },
    });

    if (!ticket) {
      return NextResponse.json(
        { message: "Ticket not found" },
        { status: 404 }
      );
    }

    if (
      user.role === "CUSTOMER" &&
      ticket.createdById !== user.id
    ) {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    if (user.role !== "CUSTOMER" && user.role !== "SUPPORT_STAFF") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    if (ticket.status === "CLOSED") {
      return NextResponse.json(
        { message: "Cannot comment on a closed ticket" },
        { status: 400 }
      );
    }

    const comment = await prisma.$transaction(async (tx) => {
      const newComment = await tx.ticketComment.create({
        data: {
          message: parsed.data.message,
          ticketId: id,
          authorId: user.id,
        },
      });

      await tx.ticketActivity.create({
        data: {
          type: "COMMENT_ADDED",
          newValue: "Comment added",
          ticketId: id,
          actorId: user.id,
        },
      });

      return newComment;
    });

    return NextResponse.json(
      { message: "Comment added successfully", comment },
      { status: 201 }
    );
  } catch (error) {
    console.error("Add comment error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
