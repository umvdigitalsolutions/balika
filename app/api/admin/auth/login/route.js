import { NextResponse } from "next/server";
import { setAdminCookie, validateAdminPassword } from "@/lib/admin-auth";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));

  if (!validateAdminPassword(body.password)) {
    return NextResponse.json({ message: "Invalid admin password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  setAdminCookie(response);
  return response;
}
