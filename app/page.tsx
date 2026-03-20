import { BlogList } from "@/components/blog-list";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 py-10 sm:px-8 lg:px-10">
      <section className="rounded-[2rem] border border-black/10 bg-white/80 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Read featured posts.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Explore blog posts from the list page and open full articles on
              dedicated post routes.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <BlogList />
      </section>
    </main>
  );
}
