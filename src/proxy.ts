import { NextResponse, type NextRequest } from "next/server";
import ids from "@/generated/school-ids.json";

const known = new Set<number>(ids as number[]);

// School pages are static files, so nothing downstream gets the chance to
// answer "no such school" with the right status. This does: an address whose
// trailing id is not a real school gets a small not-found page and a 404.
//
// The page is written here, not reached by a rewrite to a missing path. Behind
// our own server a rewrite is treated as a request to another site (the server
// listens on 127.0.0.1 and Next compares that with "localhost"), and it fails
// with a 500.
//
// It also answers addresses this site has never had (another site's old
// WordPress paths, which crawlers keep asking for) with "gone", so they stop.
const NEVER_HERE = /^\/(category|tag|author|layout-[^/]*)(\/|$)|\/page\/\d+\/?$|^\/sitemap-hot-[^/]*\.xml$/;

const NOT_FOUND = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>No such school | GoldenScholarship</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;font:17px/1.5 system-ui,sans-serif;color:#14203f;background:#f3f6fc}
main{max-width:30rem}h1{margin:0 0 8px;font-size:2rem;line-height:1.1}a{color:#2f63d9;text-underline-offset:4px}p{margin:8px 0}
</style>
</head>
<body>
<main>
<h1>We have no school at this address</h1>
<p>The link may be old or mistyped.</p>
<p><a href="/schools">Find your school</a> or <a href="/scholarships">see scholarships open to any school</a>.</p>
</main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  if (NEVER_HERE.test(request.nextUrl.pathname)) return new NextResponse(null, { status: 410 });
  const m = /-(\d+)$/.exec(request.nextUrl.pathname);
  if (m && known.has(Number(m[1]))) return NextResponse.next();
  return new NextResponse(NOT_FOUND, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=300" },
  });
}

export const config = {
  matcher: ["/schools/:slug", "/category/:path*", "/tag/:path*", "/author/:path*", "/layout-:rest/:path*", "/:first/page/:n", "/sitemap-hot-:rest"],
};
