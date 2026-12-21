import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    site
      ? "User-agent: *\nAllow: /\nSitemap: " + new URL("/sitemap.xml", site)
      : "User-agent: *\nDisallow: /",
    { headers: { "Content-Type": "text/plain" } },
  );
