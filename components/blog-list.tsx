"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store/use-app-store";

export function BlogList() {
  const posts = useAppStore((state) => state.posts);

  if (!posts.length) {
    return (
      <div className="rounded-[1.75rem] border border-dashed border-black/15 bg-white/70 p-8 text-center shadow-[0_18px_60px_rgba(15,23,42,0.04)]">
        <p className="text-lg font-semibold text-slate-900">No posts available</p>
        <p className="mt-2 text-sm text-slate-500">
          Add blog data to the store to render cards here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            Blog List
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950">
            Latest writing
          </h2>
        </div>
        <p className="text-sm text-slate-500">{posts.length} posts</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group flex h-full flex-col rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="mb-5 flex items-center justify-between gap-3 text-sm text-slate-500">
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                {post.category}
              </span>
              <span>{post.readTime}</span>
            </div>
            <div className="flex flex-1 flex-col gap-4">
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {post.title}
                </h3>
                <p className="line-clamp-3 text-base leading-7 text-slate-600">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-4 pt-4 text-sm text-slate-500">
                <span>
                  {post.author} | {post.publishedAt}
                </span>
                <Link
                  href={`/posts/${post.slug}`}
                  className="inline-flex rounded-full bg-slate-950 px-4 py-2 font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
                >
                  Read post
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
