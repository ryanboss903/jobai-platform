import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

// Public routes that DON'T require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
  '/api/courses(.*)',
  '/api/coach(.*)',
  '/api/cv(.*)',
  '/api/notifications(.*)',
  '/courses',
  '/courses/(.*)',
  '/student',
  '/student/(.*)',
  '/coach',
  '/coach/(.*)',
  '/jobs',
  '/jobs/(.*)',
  '/certificates',
  '/settings',
  '/verify(.*)',
  '/api/verify(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  // Allow public routes through without auth
  if (isPublicRoute(request)) {
    return NextResponse.next();
  }

  // For protected routes, check auth manually
  const { userId } = await auth();
  if (!userId) {
    // Redirect to sign-in using absolute URL
    const signInUrl = new URL('/sign-in', request.url);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
