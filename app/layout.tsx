import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const TITLE = "Rimola Studio — We Build What Others Only Pitch";
const DESC =
  "Rimola is a Lagos-born product studio shipping software at the intersection of fintech, applied AI, and developer infrastructure. 5+ products live, 50,000+ people served.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rimola.org"),
  title: TITLE,
  description: DESC,
  keywords: [
    "Rimola Studio", "product studio", "fintech engineering", "applied AI",
    "developer infrastructure", "Lagos", "Nigeria", "software agency", "Africa",
  ],
  authors: [{ name: "Rimola Studio" }],
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "https://rimola.org",
    siteName: "Rimola Studio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    creator: "@itsjamsltn",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
