import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  authorName,
  authorUrl,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";
import AppShell from "@/components/AppShell";
import { exercises, toSummary } from "@/data/exercises";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — 100 JavaScript Exercises, All Unlocked`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "JavaScript exercises",
    "JavaScript practice",
    "coding practice",
    "JavaScript functions",
    "learn JavaScript",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: authorName, url: authorUrl }],
  creator: authorName,
  category: "education",
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} — 100 JavaScript Exercises, All Unlocked`,
    description: siteDescription,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — 100 JavaScript Exercises, All Unlocked`,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const totalTests = exercises.reduce(
    (sum, exercise) => sum + exercise.tests.length,
    0,
  );
  return (
    <html lang="en">
      <body className="bg-app antialiased">
        <AppShell summaries={exercises.map(toSummary)} totalTests={totalTests}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
