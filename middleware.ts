// Check if there's a middleware file importing next/headers
// If this file exists, it might be causing the issue
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Simple middleware that doesn't use next/headers
  return NextResponse.next()
}
