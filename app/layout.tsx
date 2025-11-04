import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://vertex-digital.site"),
  title: {
    default: "Vertex Digital - Premium Software Development & Digital Solutions",
    template: "%s | Vertex Digital",
  },
  description:
    "Leading software agency specializing in web development, mobile apps, UI/UX design, AI solutions, and cloud infrastructure.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      maxSnippet: -1,
      maxImagePreview: "large",
      maxVideoPreview: -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://vertex-digital.site/",
    title: "Vertex Digital - Premium Software Development & Digital Solutions",
    description:
      "Leading software agency specializing in web development, mobile apps, UI/UX design, AI solutions, and cloud infrastructure.",
    siteName: "Vertex Digital",
    images: [
      {
        url: "/assets/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Vertex Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vertex Digital - Premium Software Development & Digital Solutions",
    description:
      "Leading software agency specializing in web development, mobile apps, UI/UX design, AI solutions, and cloud infrastructure.",
    images: ["/assets/hero-bg.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Vertex Digital',
              url: 'https://vertex-digital.site/',
              logo: '/favicon.ico',
              sameAs: [],
            }),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
