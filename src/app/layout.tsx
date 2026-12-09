import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import "./globals.css";
import "./background.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description =
  "Umair Ahmed is an AI Engineer working across Agentic AI, LLM applications, RAG systems and model fine-tuning.";

// Runs synchronously before first paint so a saved dark theme never flashes light.
// Defaults to light when nothing is stored or storage is unavailable.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.dataset.theme="dark";document.documentElement.style.colorScheme="dark";}}catch(e){}})();`;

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
    images: [{ url: withBasePath(profile.photo), width: 800, height: 800, alt: "Portrait of Umair Ahmed" }],
  },
  twitter: { card: "summary", title: "Umair Ahmed — AI Engineer", description, images: [withBasePath(profile.photo)] },
};

export const viewport: Viewport = { themeColor: "#f7f8fb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the theme script sets data-theme on <html> before React hydrates, which is intentional.
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AnimatedBackground />
        <CursorSpotlight />
        {children}
      </body>
    </html>
  );
}
