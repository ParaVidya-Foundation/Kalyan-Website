import { NextResponse, type NextRequest } from "next/server"
import { DASHBOARD_SSO, DASHBOARD_URL, SIGNED_IN_COOKIE, SIGNED_IN_COOKIE_OPTIONS } from "@/lib/dashboard"

/** The dashboard comes by here once after a sign-in, so that this site knows to lead there next time. */
export function GET(request: NextRequest) {
  const home = new URL("/", DASHBOARD_URL)
  const next = request.nextUrl.searchParams.get("next") ?? "/"
  // Only ever back to the dashboard, whatever the address says.
  const wanted = URL.canParse(next, home) ? new URL(next, home) : home
  const response = NextResponse.redirect(wanted.origin === home.origin ? wanted : home, {
    status: 303,
    headers: { "Cache-Control": "private, no-store" },
  })
  if (!DASHBOARD_SSO) return response
  // 400 days is the longest browsers allow; the dashboard renews it while the session is in use.
  response.cookies.set(SIGNED_IN_COOKIE, "1", { ...SIGNED_IN_COOKIE_OPTIONS, maxAge: 400 * 24 * 60 * 60 })
  return response
}
