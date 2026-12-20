import { NextResponse, type NextRequest } from "next/server";
import { cleanInput, createInvite } from "@/lib/invites";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const data = cleanInput(await req.json());
    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
    const res = await createInvite(data, ip);
    return NextResponse.json(res);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
