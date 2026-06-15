// src/middleware.ts
// Clerk's Next.js middleware runs on every matched request BEFORE it hits a route.
// It attaches the authenticated user's session to the request so server components
// and API routes can call `auth()` or `currentUser()` from @clerk/nextjs/server.
//
// `clerkMiddleware` with the `isPublicRoute` helper means:
//   - Public routes (homepage, sign-in, sign-up) are accessible without auth.
//   - Every other route requires a signed-in user; Clerk redirects to /sign-in if not.

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Routes that do NOT require authentication
const isPublicRoute = createRouteMatcher([
  "/",          // homepage
  "/sign-in(.*)",
  "/sign-up(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  // If the route is not public, enforce authentication
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  // Run middleware on all routes except Next.js internals and static files
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
