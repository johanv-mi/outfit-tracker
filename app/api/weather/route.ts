import { NextResponse } from "next/server";

export async function GET() {
  //Bara för testning
  return NextResponse.json({
    weather: "sunny",
    temperature: 20,
  });
}
