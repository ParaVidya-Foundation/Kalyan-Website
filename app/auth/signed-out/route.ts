import { NextResponse, type NextRequest } from "next/server"
import { DASHBOARD_URL, SIGNED_IN_COOKIE, SIGNED_IN_COOKIE_OPTIONS } from "@/lib/dashboard"

/** The dashboard leads here after a sign-out, or when the session behind the marker has ended. */
export function GET(request: NextRequest) {
  const to = request.nextUrl.searchParams.get("to")
  // A relative address keeps the visitor on the domain they came by.
  const location = to === "dashboard" ? `${DASHBOARD_URL}/` : to === "login" ? "/login" : "/"
  const response = new NextResponse(null, { status: 303, headers: { Location: location, "Cache-Control": "private, no-store" } })
  response.cookies.set(SIGNED_IN_COOKIE, "", { ...SIGNED_IN_COOKIE_OPTIONS, maxAge: 0 })
  return response
}
