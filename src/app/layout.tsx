import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rishikmora.com"),
  title: {
    default: "Rishik Mora | AI Engineer, Full Stack Developer & Builder",
    template: "%s | Rishik Mora",
  },
  description:
    "A cinematic 3D portfolio for Rishik Mora — AI Engineer & Full Stack Developer. Explore autonomous AI agents, LLM evaluation, computer vision, and compiler engineering through an interactive AI assistant, live GitHub intelligence, and runnable project demos.",
  keywords: [
    "Rishik Mora",
    "AI Engineer",
    "Full Stack Developer",
    "LLM Evaluation",
    "Multi-Agent Systems",
    "Computer Vision",
    "Compiler Engineering",
    "Next.js",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Rishik Mora" }],
  creator: "Rishik Mora",
  openGraph: {
    title: "Rishik Mora | AI Engineer, Full Stack Developer & Builder",
    description:
      "Explore Rishik Mora's interactive 3D universe of autonomous agents, LLM evals, computer vision, compiler systems, and full stack projects.",
    url: "https://rishikmora.com",
    siteName: "Rishik Mora Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishik Mora | AI Engineer, Full Stack Developer & Builder",
    description:
      "A premium, cinematic 3D portfolio showcasing AI engineering, full stack systems, real-world projects, and future-founder ambition.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
  themeColor: "#03050C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
