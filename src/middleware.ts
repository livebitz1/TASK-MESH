import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // apply to all routes except _next/static, assets, etc
    "/((?!_next/static|_next/image|favicon.ico|robots.txt).*)",
  ],
};
