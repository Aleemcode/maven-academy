// Routing Middleware: Taste Lab and Prompt Lab (app/taste-lab, app/prompt-lab) are for students only.
// Without a session cookie we send the visitor to log in; with one, the request continues to the static files.
// The page itself then loads /api/lab-boot, which checks the session against the roster and restores the
// student's saved lab work before the lab starts.

export const config = {
  matcher: ["/", "/app/taste-lab", "/app/taste-lab/:path*", "/app/prompt-lab", "/app/prompt-lab/:path*"]
};

// Cohort 2 launch: until 8:30 pm Lagos time on 2 Dec 2026 the homepage shows the Cohort 1 page.
// After that the new academy page is served automatically. Add ?preview to see the new page early.
const LAUNCH_AT = Date.parse("2026-12-02T20:30:00+01:00");

function hasCookie(req, name) {
  return (req.headers.get("cookie") || "").split(/;\s*/).some(c => c.startsWith(name + "=") && c.length > name.length + 1);
}

export default function middleware(req) {
  const url = new URL(req.url);
  if (url.pathname === "/") {
    if (Date.now() < LAUNCH_AT && !url.searchParams.has("preview")) {
      return new Response(null, { headers: { "x-middleware-rewrite": new URL("/cohort1/", url).toString(), "cache-control": "no-store" } });
    }
    return;
  }
  const m = url.pathname.match(/^\/app\/(taste-lab|prompt-lab)(\/.*)?$/);
  if (!m) return;
  const app = m[1], rest = m[2];
  if (!rest) return Response.redirect(new URL(`/app/${app}/${url.search}`, url), 308);
  if (!hasCookie(req, "mab_at")) {
    return Response.redirect(new URL(`/app/login?next=${encodeURIComponent(`/app/${app}/${url.search}`)}`, url), 302);
  }
  // fall through to the static files
}
