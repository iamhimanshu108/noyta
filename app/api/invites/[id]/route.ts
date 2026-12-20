import { NextResponse, type NextRequest } from "next/server";
import { cleanInput, getInviteForEdit, updateInvite } from "@/lib/invites";

export const runtime = "nodejs";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = req.headers.get("x-edit-token") ?? "";
  const inv = await getInviteForEdit(id, token);
  if (!inv) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(inv);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = req.headers.get("x-edit-token") ?? "";
  try {
    const data = cleanInput(await req.json());
    const res = await updateInvite(id, token, data);
    if (!res) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
    return NextResponse.json(res);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
