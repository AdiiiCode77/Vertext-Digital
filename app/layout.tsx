import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Vertex Digital - Premium Software Development & Digital Solutions",
  description: "Leading software agency specializing in web development, mobile apps, UI/UX design, AI solutions, and cloud infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
