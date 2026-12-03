import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
  display: "swap",
});

const title = "Abdul Moiz Hussain | Backend engineer, Go and MERN";
const description =
  "Backend engineer working in Go and the MERN stack. APIs, real-time systems, background workers and the React interfaces that use them.";

export const metadata: Metadata = {
  metadataBase: new URL("https://abdulmoizhussain.me"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={hostGrotesk.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
