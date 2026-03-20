"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store/use-app-store";

export function AppHeader() {
  const username = useAppStore((state) => state.username);
  const logout = useAppStore((state) => state.logout);

  return (
    <header className="border-b border-black/10 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="text-lg font-semibold tracking-[-0.03em] text-slate-950"
        >
          Blog Application
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-700">
          {username ? (
            <>
              <p>Welcome, {username}</p>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-black/10 px-4 py-2 transition-colors hover:border-[var(--accent-strong)] hover:text-[var(--accent-strong)]"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-black/10 px-4 py-2 transition-colors hover:border-[var(--accent-strong)] hover:text-[var(--accent-strong)]"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
