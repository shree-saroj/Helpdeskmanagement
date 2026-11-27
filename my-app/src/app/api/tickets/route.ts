
import { NextResponse } from "next/server";
import { getApiUser } from "../../../../lib/auth/api-session";
import { createdTicketUseCase } from "@/application/ticket/create-ticket";


export async function POST(request: Request) {
  try {
    const user = await getApiUser();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (user.role !== "CUSTOMER") {
      return NextResponse.json(
        { message: "Only customers can create tickets" },
        { status: 403 }
      );
    }

    const body: unknown = await request.json();

    const ticket = await createdTicketUseCase(body, user.id);

    return NextResponse.json(
      { message: "Ticket created successfully", ticket },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Invalid JSON body" },
        { status: 400 }
      );
    }

    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { message: "Invalid ticket data", errors: error.message },
        { status: 400 }
      );
    }

    console.error("Create ticket error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
