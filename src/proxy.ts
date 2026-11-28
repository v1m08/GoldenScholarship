import { NextResponse, type NextRequest } from "next/server";
import ids from "@/generated/school-ids.json";

const known = new Set<number>(ids as number[]);

// School pages are static files, so nothing downstream gets the chance to
// answer "no such school" with the right status. This does: an address whose
// trailing id is not a real school is sent to a path that does not exist,
// which renders the normal not-found page with a 404.
//
// It also answers addresses this site has never had (another site's old
// WordPress paths, which crawlers keep asking for) with "gone", so they stop.
const NEVER_HERE = /^\/(category|tag|author)(\/|$)|^\/sitemap-hot-[^/]*\.xml$/;

export function proxy(request: NextRequest) {
  if (NEVER_HERE.test(request.nextUrl.pathname)) return new NextResponse(null, { status: 410 });
  const m = /-(\d+)$/.exec(request.nextUrl.pathname);
  if (m && known.has(Number(m[1]))) return NextResponse.next();
  return NextResponse.rewrite(new URL("/no-such-page", request.url));
}

export const config = {
  matcher: ["/schools/:slug", "/category/:path*", "/tag/:path*", "/author/:path*", "/sitemap-hot-:rest"],
};
