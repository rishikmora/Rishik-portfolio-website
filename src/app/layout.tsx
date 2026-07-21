import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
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
  colorScheme: "light",
  themeColor: "#F7F4EC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
