import { NextRequest, NextResponse } from "next/server";
import { RouteContext } from "../comments/route";
import { getApiUser } from "../../../../../../lib/auth/api-session";
import { assignTicketSchema } from "../../../../../../lib/validations/ticket";
import { prisma } from "../../../../../../lib/prisma";
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== "SUPPORT_STAFF") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    const body: unknown = await request.json();
    const result = assignTicketSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Invalid staff ID" },
        { status: 400 },
      );
    }
    const ticket = await prisma.ticket.findUnique({
      where: { id },
    });
    if (!ticket) {
      return NextResponse.json(
        { message: "Ticket not found" },
        { status: 404 },
      );
    }
    const staff = await prisma.user.findUnique({
      where: { id: result.data.assignedToId },
      select: { id: true, name: true, email: true, role: true },
    });
    if (!staff || staff.role !== "SUPPORT_STAFF") {
      return NextResponse.json(
        { message: "Invalid support staff member" },
        { status: 400 },
      );
    }

    if (ticket.assignedToId === staff.id) {
      return NextResponse.json(
        { message: "Ticket is already assigned to this staff member" },
        { status: 400 },
      );
    }

    const updatedTicket = await prisma.$transaction(async (tx) => {
      const isReassignment = Boolean(ticket.assignedToId);

      await tx.ticketAssignment.create({
        data: {
          ticketId: ticket.id,
          assignedById: user.id,
          assignedToId: staff.id,
        },
      });

      await tx.ticketActivity.create({
        data: {
          type: isReassignment ? "REASSIGNED" : "ASSIGNED",
          oldValue: ticket.assignedToId ?? "Unassigned",
          newValue: staff.name,
          ticketId: ticket.id,
          actorId: user.id,
        },
      });

      return tx.ticket.update({
        where: { id: ticket.id },
        data: { assignedToId: staff.id },
        include: {
          assignedTo: {
            select: { id: true, name: true, email: true },
          },
        },
      });
    });

    return NextResponse.json({
      message: "Ticket assigned successfully",
      ticket: updatedTicket,
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to assign ticket" },
      { status: 500 },
    );
  }
}
