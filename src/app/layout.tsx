import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Syne } from "next/font/google";
import data from "@/data/portfolio.json";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prathameshmungekar.dev"),
  title: {
    default: `${data.brand.name} — Generative AI Engineer`,
    template: `%s — ${data.brand.name}`
  },
  description: data.brand.seoDescription,
  keywords: [
    "Generative AI Engineer",
    "LLM Engineer",
    "RAG",
    "LangGraph",
    "AI Agents",
    "Next.js",
    "Prathamesh Mungekar"
  ],
  authors: [{ name: data.brand.name, url: data.links.github }],
  creator: data.brand.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${data.brand.name} — Building intelligent applications`,
    description: data.brand.seoDescription,
    url: "/",
    siteName: data.brand.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }]
  },
  twitter: {
    card: "summary_large_image",
    title: `${data.brand.name} — Generative AI Engineer`,
    description: data.brand.seoDescription,
    images: ["/opengraph-image"]
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden">{children}</body>
    </html>
  );
}
