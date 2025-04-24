import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Simple middleware that doesn't cause redirect loops
  // Only redirect if absolutely necessary

  // Check if we're already on the dashboard to avoid loops
  if (request.nextUrl.pathname === "/dashboard") {
    return NextResponse.next()
  }

  // For the root path, let the page component handle the redirect
  if (request.nextUrl.pathname === "/") {
    return NextResponse.next()
  }

  // For other paths, proceed normally
  return NextResponse.next()
}

// Specify paths this middleware should run on
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
