"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createBlogSlice } from "@/lib/store/slices/blog-slice";
import { createSessionSlice } from "@/lib/store/slices/session-slice";
import type { AppStore } from "@/lib/types";

export const useAppStore = create<AppStore>()(
  persist(
    (...args) => ({
      ...createSessionSlice(...args),
      ...createBlogSlice(...args),
    }),
    {
      name: "blog-app-store",
      partialize: (state) => ({
        username: state.username,
      }),
    }
  )
);
