import { NextResponse, type NextRequest } from "next/server"
import { DASHBOARD_SSO, DASHBOARD_URL, SIGNED_IN_COOKIE } from "@/lib/dashboard"

/** Signed-in visitors go on to the dashboard, which checks their session and sends them back if it has ended. */
export function proxy(request: NextRequest) {
  if (!DASHBOARD_SSO || !request.cookies.has(SIGNED_IN_COOKIE)) return NextResponse.next()
  const from = request.nextUrl.pathname === "/login" ? "?from=login" : ""
  return NextResponse.redirect(`${DASHBOARD_URL}/auth/sso/enter${from}`, {
    status: 303,
    headers: { "Cache-Control": "private, no-store" },
  })
}

export const config = { matcher: ["/", "/login"] }
