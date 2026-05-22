import type { Metadata } from "next";
import { Outfit, Sarabun } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers/query-provider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  variable: "--font-sarabun",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AetherBlog - Modern CMS & Publication Platform",
  description: "A premium, clean-architecture publishing platform built with Next.js, Drizzle, and React.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${outfit.variable} ${sarabun.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

