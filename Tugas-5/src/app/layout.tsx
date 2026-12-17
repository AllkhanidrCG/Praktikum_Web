import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LabStock | Inventaris Barang Lab",
  description: "Aplikasi inventaris laboratorium dengan Next.js, Prisma ORM, dan Supabase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
