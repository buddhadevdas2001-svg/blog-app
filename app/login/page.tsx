"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store/use-app-store";

export default function LoginPage() {
  const [usernameInput, setUsernameInput] = useState("");
  const username = useAppStore((state) => state.username);
  const login = useAppStore((state) => state.login);
  const router = useRouter();

  useEffect(() => {
    if (username) {
      router.replace("/");
    }
  }, [router, username]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextUsername = usernameInput.trim();

    if (!nextUsername) {
      return;
    }

    login(nextUsername);
    router.push("/");
  };

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-6 py-10 sm:px-8 lg:px-10">
      <section className="w-full max-w-md rounded-[2rem] border border-black/10 bg-white/90 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-4 py-1 text-sm font-semibold text-[var(--accent-strong)]">
            Login
          </span>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">
            Access your reading session
          </h1>
          <p className="text-base leading-7 text-slate-600">
            Enter a username to personalize the header and keep your session
            active across refreshes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Username</span>
            <input
              type="text"
              value={usernameInput}
              onChange={(event) => setUsernameInput(event.target.value)}
              placeholder="Enter username"
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-[var(--accent-strong)]"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
          >
            Login
          </button>
        </form>
      </section>
    </main>
  );
}
