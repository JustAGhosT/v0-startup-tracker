import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs"

export async function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Create a Supabase client configured to use cookies
  const supabase = createMiddlewareClient({ req: request, res: response })

  // Refresh session if expired - this is key for session persistence
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Get the pathname from the URL
  const { pathname } = request.nextUrl

  // Public routes that don't require authentication
  const publicRoutes = ["/", "/login", "/signup", "/auth/callback"]
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route))

  // If the user is on a public route and is authenticated, redirect to dashboard
  // (except for the homepage which can be viewed by authenticated users)
  if (session && isPublicRoute && pathname !== "/" && !pathname.startsWith("/auth/callback")) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // If the user is on a protected route and is not authenticated, redirect to login
  if (!session && pathname.startsWith("/dashboard")) {
    const redirectUrl = new URL("/login", request.url)
    redirectUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(redirectUrl)
  }

  // For all other cases, proceed
  return response
}

// Specify paths this middleware should run on
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.svg).*)"],
}
