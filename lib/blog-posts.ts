import type { BlogPost } from "@/lib/types";

const BLOG_POSTS: BlogPost[] = [
  {
    slug: "designing-content-that-gets-read",
    title: "Designing Content That Gets Read",
    excerpt:
      "Strong blog experiences come from clarity, pacing, and a layout that makes reading feel effortless.",
    category: "Content Strategy",
    author: "Maya Chen",
    publishedAt: "March 10, 2026",
    readTime: "4 min read",
    content: [
      "A good blog post starts before the first sentence. Readers decide whether to keep going based on the title, the opening paragraph, and the visual structure around them.",
      "That means the list page matters as much as the article page. Clear summaries, strong titles, and visible metadata help users choose the right post faster.",
      "Once inside an article, spacing and rhythm keep the page readable. Short sections, consistent typography, and a calm layout reduce friction and keep attention on the writing.",
    ],
  },
  {
    slug: "state-management-with-zustand-slices",
    title: "State Management with Zustand Slices",
    excerpt:
      "Slice-based stores keep shared state modular, making it easier to grow features without turning the store into a single large file.",
    category: "Frontend",
    author: "Arjun Patel",
    publishedAt: "March 14, 2026",
    readTime: "5 min read",
    content: [
      "Zustand works well for small and medium applications because the API stays close to plain JavaScript. You define state, expose actions, and consume only what each component needs.",
      "A slice structure improves that model further by separating domain concerns. Session logic can live in one slice, blog data in another, while the final store composes both into a single hook.",
      "This makes change safer. New features can extend a focused slice instead of editing one crowded object that mixes unrelated concerns.",
    ],
  },
  {
    slug: "building-better-reading-routes",
    title: "Building Better Reading Routes",
    excerpt:
      "Single-post routes should feel direct: fast navigation, clear metadata, and a simple path back to the full list.",
    category: "Routing",
    author: "Elena Brooks",
    publishedAt: "March 18, 2026",
    readTime: "3 min read",
    content: [
      "Dynamic routes in a blog application should do one job well: resolve the selected post and present it with minimal ceremony.",
      "In the App Router, that means keeping the route component server-first, awaiting async params correctly, and using notFound when a slug does not exist.",
      "The result is a route structure that stays predictable for users and maintainable for the codebase.",
    ],
  },
];

export function getAllPosts() {
  return BLOG_POSTS;
}

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
