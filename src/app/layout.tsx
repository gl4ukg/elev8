import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://elev8.com";
const title = "elev8 — elevate your career";
const description =
  "Build your resume, collect accomplishments, reviews, and elevate your career.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | elev8",
  },
  description,
  applicationName: "elev8",
  themeColor: "#006EEF",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    images: [{ url: "/hero-illustration.png", width: 1200, height: 630, alt: "elev8" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/hero-illustration.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--background)] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
