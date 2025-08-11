// middleware.js - Fixed version
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

async function decodeToken(token) {
  try {
    if (!token) return null;
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return {
      id: payload.id,
      email: payload.email,
      role: payload.role || "user",
    };
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
}

async function withAuth(request) {
  try {
    // Your auth logic here if needed
    return null; // Return null if no auth redirect needed
  } catch (error) {
    console.error("Auth middleware error:", error);
    return NextResponse.json(
      { message: "Authentication error" },
      { status: 500 }
    );
  }
}

export async function middleware(request) {
  // First check authentication
  const authResult = await withAuth(request);
  if (authResult) return authResult;

  // Then handle internationalization
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*).*)",
    "/admin/:path*",
    "/:locale/admin/:path*",
  ],
};
