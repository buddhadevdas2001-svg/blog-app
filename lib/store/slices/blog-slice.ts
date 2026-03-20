import type { StateCreator } from "zustand";
import { getAllPosts } from "@/lib/blog-posts";
import type { AppStore, BlogSlice } from "@/lib/types";

export const createBlogSlice: StateCreator<
  AppStore,
  [],
  [],
  BlogSlice
> = () => ({
  posts: getAllPosts(),
});
