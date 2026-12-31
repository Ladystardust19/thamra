import { NextResponse } from "next/server";

// The first-purchase promotion has ended. Stale clients cannot claim it.
export async function POST() {
  const response = NextResponse.json({ active: false }, { status: 410 });
  response.cookies.delete("thamra-nano-offer");
  return response;
}
