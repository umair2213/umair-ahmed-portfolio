import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description =
  "Umair Ahmed is an AI Engineer working across Agentic AI, LLM applications, RAG systems and model fine-tuning.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: "Umair Ahmed — AI Engineer", template: "%s | Umair Ahmed" },
  description,
  keywords: ["AI Engineer", "Agentic AI", "LLM", "RAG", "LangChain", "LangGraph", "Portfolio", "Pakistan"],
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Umair Ahmed",
    title: "Umair Ahmed — AI Engineer",
    description,
    images: [{ url: profile.photo, width: 800, height: 800, alt: "Portrait of Umair Ahmed" }],
  },
  twitter: { card: "summary", title: "Umair Ahmed — AI Engineer", description, images: [profile.photo] },
};

export const viewport: Viewport = { themeColor: "#f7f8fb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
