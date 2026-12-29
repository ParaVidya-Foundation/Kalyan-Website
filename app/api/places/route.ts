import { NextResponse, type NextRequest } from "next/server"
import { DASHBOARD_URL } from "@/lib/dashboard"

/** Birthplace search, answered by the dashboard. The browser may only talk to this site (connect-src). */
export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 100)
  if (q.length < 2) return NextResponse.json({ results: [] })
  try {
    const reply = await fetch(`${DASHBOARD_URL}/api/places?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(8000) })
    if (!reply.ok) throw new Error(String(reply.status))
    return NextResponse.json(await reply.json(), { headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } })
  } catch {
    return NextResponse.json({ error: "Place search is unavailable." }, { status: 502, headers: { "Cache-Control": "no-store" } })
  }
}
