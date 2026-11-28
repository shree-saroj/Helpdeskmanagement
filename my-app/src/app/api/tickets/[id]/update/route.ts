import { NextResponse } from "next/server";
import { getApiUser } from "../../../../../../lib/auth/api-session";
import { RouteContext } from "../comments/route";
import { updateTicketSchema } from "../../../../../../lib/validations/ticket";
import { prisma } from "../../../../../../lib/prisma";
import { canChangeStatus } from "@/domain/ticket/ticket-rules";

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