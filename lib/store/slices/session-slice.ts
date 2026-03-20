import type { StateCreator } from "zustand";
import type { AppStore, SessionSlice } from "@/lib/types";

export const createSessionSlice: StateCreator<
  AppStore,
  [],
  [],
  SessionSlice
> = (set) => ({
  username: null,
  login: (username: string) =>
    set(() => ({
      username,
    })),
  logout: () =>
    set(() => ({
      username: null,
    })),
});
