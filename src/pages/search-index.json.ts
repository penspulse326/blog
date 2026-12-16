import type { APIRoute } from "astro";
import {
  getAllBlogPosts,
  getAllNotes,
  getAllPlans,
  stripMarkdownToPlainText,
} from "../lib/content";
import { SECTIONS } from "../site.config";

export interface SearchIndexItem {
  title: string;
  url: string;
  type: "blog" | "plans" | "notes";
  typeLabel: string;
  meta: string;
  tags: string[];
  excerpt: string;
  content: string;
}

const MAX_CONTENT_CHARS = 1600;

function truncateContent(text: string): string {
  if (text.length <= MAX_CONTENT_CHARS) {
    return text;
  }
  return text.slice(0, MAX_CONTENT_CHARS);
}

export const GET: APIRoute = async () => {
  const [posts, plans, notes] = await Promise.all([
    getAllBlogPosts(),
    getAllPlans(),
    getAllNotes(),
  ]);

  const items: SearchIndexItem[] = [
    ...posts.map((post) => ({
      title: post.title,
      url: `${SECTIONS.blog.href}/${post.slug}`,
      type: "blog" as const,
      typeLabel: SECTIONS.blog.title,
      meta: post.dateString || "隨筆",
      tags: [...post.tags, ...post.keywords],
      excerpt: post.description,
      content: truncateContent(stripMarkdownToPlainText(post.entry.body)),
    })),
    ...plans.map((plan) => ({
      title: `Day ${plan.dayNumber} - ${plan.title}`,
      url: `${SECTIONS.plans.href}/${plan.slug}`,
      type: "plans" as const,
      typeLabel: SECTIONS.plans.title,
      meta: plan.seriesTitle,
      tags: plan.tags,
      excerpt: plan.description,
      content: truncateContent(stripMarkdownToPlainText(plan.entry.body)),
    })),
    ...notes.map((note) => ({
      title: note.title,
      url: `${SECTIONS.notes.href}/${note.slug}`,
      type: "notes" as const,
      typeLabel: SECTIONS.notes.title,
      meta: note.subCategory ? `${note.category} / ${note.subCategory}` : note.category,
      tags: [note.category, ...(note.subCategory ? [note.subCategory] : []), ...note.tags],
      excerpt: note.description,
      content: truncateContent(stripMarkdownToPlainText(note.entry.body)),
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
