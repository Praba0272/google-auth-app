import { NextResponse } from "next/server";

export function middleware(req) {
  const userCookie = req.cookies.get("user_session");
  const { pathname } = req.nextUrl;

  if (!userCookie && pathname.startsWith("/welcome")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (userCookie && pathname.startsWith("/login")) {
    return NextResponse.redirect(new URL("/welcome", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/welcome"],
};
