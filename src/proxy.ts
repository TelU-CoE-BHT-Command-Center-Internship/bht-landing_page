import { type NextRequest, NextResponse } from "next/server";

/**
 * Rewrites Indonesian public URLs (`/`, `/members`, `/nexus`) to the shared `/[locale]`
 * route tree under `/id`, and redirects explicit `/id` prefixes and legacy `/anggota` paths to the
 * canonical English-slug paths.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/id" || pathname.startsWith("/id/")) {
    const stripped = pathname.slice(3) || "/";
    const target =
      stripped === "/anggota"
        ? "/members"
        : stripped.startsWith("/anggota/")
          ? `/members${stripped.slice("/anggota".length)}`
          : stripped;
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, { status: 308 });
  }

  if (pathname === "/anggota" || pathname.startsWith("/anggota/")) {
    const rest = pathname.slice("/anggota".length);
    const url = request.nextUrl.clone();
    url.pathname = `/members${rest}`;
    return NextResponse.redirect(url, { status: 308 });
  }

  if (pathname === "/") {
    return NextResponse.rewrite(new URL(`/id${search}`, request.url));
  }
  if (pathname === "/members" || pathname.startsWith("/members/")) {
    const rest = pathname.slice("/members".length);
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
  matcher: [
    "/",
    "/members",
    "/members/:path*",
    "/anggota",
    "/anggota/:path*",
    "/nexus",
    "/id",
    "/id/:path*",
  ],
};
