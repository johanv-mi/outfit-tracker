import { db } from "@/prisma/db";
import { NextRequest } from "next/server";

export async function GET() {
  try {
    const sessions = await db.trainingSession.findMany({
      orderBy: { date: "desc" },
    });
    return Response.json(sessions);
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const session = await db.trainingSession.create({
      data: body,
    });
    return Response.json({ success: true, session }, { status: 201 });
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
