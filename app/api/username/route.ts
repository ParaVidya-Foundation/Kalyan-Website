import { NextResponse, type NextRequest } from "next/server"
import { DASHBOARD_URL } from "@/lib/dashboard"

const text = (value: unknown) => (typeof value === "string" ? value.slice(0, 80) : "")

/** Whether a username is free, and free ones for a name. The dashboard answers, and checks again on saving. */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  try {
    const reply = await fetch(`${DASHBOARD_URL}/api/auth/username`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: text(body?.username), first: text(body?.first), middle: text(body?.middle), last: text(body?.last) }),
      signal: AbortSignal.timeout(8000),
    })
    if (!reply.ok) throw new Error(String(reply.status))
    return NextResponse.json(await reply.json(), { headers: { "Cache-Control": "no-store" } })
  } catch {
    return NextResponse.json({ error: "The username can't be checked right now." }, { status: 502, headers: { "Cache-Control": "no-store" } })
  }
}
