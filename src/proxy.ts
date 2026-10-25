import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";

const MARKDOWN_ACCEPT = "text/markdown";

function acceptsMarkdown(request: NextRequest) {
  return request.headers.get("accept")?.includes(MARKDOWN_ACCEPT) ?? false;
}

export default clerkMiddleware((_auth, request) => {
  if (acceptsMarkdown(request)) {
    const pathname = request.nextUrl.pathname;
    
    if (pathname === "/") {
      return NextResponse.rewrite(new URL("/agent-content/home", request.url));
    }

    // Allow /docs, /llms.txt, and /sitemap.xml to reach their existing routes
    if (pathname === "/docs" || pathname === "/llms.txt" || pathname === "/sitemap.xml") {
      return NextResponse.next();
    }

    if (!pathname.startsWith("/agent-content/")) {
      return NextResponse.rewrite(new URL("/agent-content/not-found", request.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
