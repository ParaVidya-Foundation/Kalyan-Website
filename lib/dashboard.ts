/** The KALYAN Dashboard holds the only session; this site sends people there to sign in. */
export const DASHBOARD_URL = (process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://kalyan-dashboard.vercel.app").replace(/\/+$/, "")

/**
 * Set to "1" only once the live dashboard answers /auth/sso/login, /auth/sso/enter and /auth/sso/onboarding. Until then its own
 * login page takes email sign-ins, and this site keeps no marker (which would lead visitors to a missing page).
 */
export const DASHBOARD_SSO = process.env.NEXT_PUBLIC_DASHBOARD_SSO === "1"

/**
 * Says only that somebody is probably signed in at the dashboard: no identity, no token.
 * The dashboard checks the real session, so a stale or made-up marker gives access to nothing.
 */
export const SIGNED_IN_COOKIE = "kalyan_signed_in"
export const SIGNED_IN_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const
