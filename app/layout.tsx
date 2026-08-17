import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rimola.org"),
  title: "Rimola Studio — Built in Africa. Built for the World.",
  description:
    "Rimola is a Lagos-based product studio designing software at the intersection of fintech, AI, and developer tooling. 5+ products shipped, 50,000+ users.",
  keywords: [
    "Rimola Studio", "product studio", "fintech", "AI", "developer tooling",
    "Lagos", "Nigeria", "software", "Africa",
  ],
  openGraph: {
    title: "Rimola Studio — Built in Africa. Built for the World.",
    description:
      "A product studio grounded in execution. Software at the intersection of fintech, AI, and developer tooling.",
    url: "https://rimola.org",
    siteName: "Rimola Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rimola Studio — Built in Africa. Built for the World.",
    description: "A product studio grounded in execution.",
    creator: "@itsjamsltn",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
