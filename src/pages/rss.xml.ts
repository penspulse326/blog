import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getAllBlogPosts } from "../lib/content";
import { SITE } from "../site.config";

export async function GET(context: APIContext) {
  const posts = await getAllBlogPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    trailingSlash: false,
    customData: `<language>${SITE.lang}</language>`,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: `/blog/${post.slug}`,
      categories: post.tags,
    })),
  });
}
