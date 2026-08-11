import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Moiz Hussain | Backend Engineer & OSS Contributor",
  description:
    "Backend-first full-stack engineer with 20 merged upstream pull requests across Alibaba OpenCodeReview, CNCF projects, Apache tooling, and SRE codebases.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
