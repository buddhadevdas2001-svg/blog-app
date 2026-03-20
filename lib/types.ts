export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  content: string[];
};

export type SessionSlice = {
  username: string | null;
  login: (username: string) => void;
  logout: () => void;
};

export type BlogSlice = {
  posts: BlogPost[];
};

export type AppStore = SessionSlice & BlogSlice;
