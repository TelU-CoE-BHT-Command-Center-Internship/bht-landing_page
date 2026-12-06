import { type NextRequest, NextResponse } from "next/server";

/**
 * Rewrites clean Indonesian public URLs (`/`, `/anggota`, `/nexus`) to the shared `/[locale]`
 * route tree under `/id`, and redirects explicit `/id` prefixes back to the canonical Indonesian path.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/id" || pathname.startsWith("/id/")) {
    const stripped = pathname.slice(3) || "/";
    const target =
      stripped === "/members"
        ? "/anggota"
        : stripped.startsWith("/members/")
          ? `/anggota${stripped.slice("/members".length)}`
          : stripped;
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, { status: 308 });
  }

  if (pathname === "/") {
    return NextResponse.rewrite(new URL(`/id${search}`, request.url));
  }
  if (pathname === "/anggota" || pathname.startsWith("/anggota/")) {
    const rest = pathname.slice("/anggota".length);
    return NextResponse.rewrite(
      new URL(`/id/members${rest}${search}`, request.url),
    );
  }
  if (pathname === "/nexus") {
    return NextResponse.rewrite(new URL(`/id/nexus${search}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/anggota", "/anggota/:path*", "/nexus", "/id", "/id/:path*"],
};
