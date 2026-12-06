import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL, profile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const TITLE = `${profile.name} · Full-stack engineer`;
const DESCRIPTION =
  "Full-stack engineer working in TypeScript, Ruby on Rails and PostgreSQL. Sr. SDE 1 at GoComet; founder of Prvaha; author of the Tributary CLI and Cardwise.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Bhuneshvar",
    "full-stack engineer",
    "PostgreSQL",
    "TypeScript",
    "Ruby on Rails",
    "Next.js",
    "NestJS",
    "multi-tenant SaaS",
  ],
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
