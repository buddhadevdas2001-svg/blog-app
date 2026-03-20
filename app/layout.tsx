import type { Metadata } from "next";
import { AppHeader } from "@/components/app-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog Application",
  description:
    "A blog application with a blog list, single post view, and Zustand-powered login state.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <div className="relative flex min-h-full flex-col">
          <AppHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
