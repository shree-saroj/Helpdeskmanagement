
import { NextResponse } from "next/server";
import { getApiUser } from "../../../../../lib/auth/api-session";
import { prisma } from "../../../../../lib/prisma";
import { canChangeStatus } from "@/domain/ticket/ticket-rules";
import { updateTicketSchema } from "../../../../../lib/validations/ticket";


type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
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

    const ticket = await prisma.ticket.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        assignedTo: {
          select: { id: true, name: true, email: true },
        },
        comments: {
          include: {
            author: {
              select: { id: true, name: true, role: true },
            },
          },
          orderBy: { createdAt: "asc" },
        },
        activities: {
          include: {
            actor: {
              select: { id: true, name: true, role: true },
            },
          },
          orderBy: { createdAt: "desc" },
        },
        assignments: {
          include: {
            assignedBy: {
              select: { id: true, name: true },
            },
            assignedTo: {
              select: { id: true, name: true },
            },
          },
          orderBy: { assignedAt: "desc" },
        },
      },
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

    return NextResponse.json({ ticket });
  } catch (error) {
    console.error("Get ticket details error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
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
       if (user.role !== "SUPPORT_STAFF") {
      return NextResponse.json(
        { message: "Only support staff can update tickets" },
        { status: 403 }
      );
    }

    const {id} = await params;
    const body = await request.json();
    const parsed = updateTicketSchema.safeParse(body);


       if (!parsed.success) {
      return NextResponse.json(
        { message: "Invalid update", errors: parsed.error.issues },
        { status: 400 }
      );
    }

    const existing = await prisma.ticket.findUnique({
        where:{id},
    });

    if (!existing){return NextResponse.json(
        {message: "Ticket NOt Found"},
        {status:404}
    );}
    const { status, priority}= parsed.data;

    if (status && !canChangeStatus(existing.status,status)){
        return NextResponse.json(
            {message: `Cannot change status from ${existing.status}to ${status}`},
        );

    }

    if (existing.status ==="CLOSED" && priority) {
        return NextResponse.json(
            {message: "Cannot update a closed ticket"}
            ,{status: 400}
        );
    }
    const updateTicket = await prisma.$transaction(async (tx)=>{
        if(status){
            await tx.ticketActivity.create({
                data:{
                    type: "STATUS_CHANGED",
                    oldValue: existing.status,
                    newValue:status,
                    ticketId:id,
                    actorId: user.id,
                },
            });
        }
        if (priority && priority !== existing.priority) {
        await tx.ticketActivity.create({
          data: {
            type: "PRIORITY_CHANGED",
            oldValue: existing.priority,
            newValue: priority,
            ticketId: id,
            actorId: user.id,
          },
        });
      }

      return tx.ticket.update({
        where: { id },
        data: {
          ...(status ? { status } : {}),
          ...(priority ? { priority } : {}),
        },
      });
    });

    return NextResponse.json({
      message: "Ticket updated successfully",
      ticket: updateTicket,
    });
  } catch (error) {
    console.error("Update ticket error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}