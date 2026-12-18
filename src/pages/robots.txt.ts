import type { APIRoute } from "astro";
import { SITE } from "../site.config";

export const GET: APIRoute = () => {
  const baseUrl = import.meta.env.SITE || SITE.url;
  const sitemapUrl = new URL("sitemap-index.xml", baseUrl).href;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(robots, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
