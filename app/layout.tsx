import type { Metadata, Viewport } from "next";
import { Courier_Prime, Tinos } from "next/font/google";
import { Shortcuts } from "@/components/shortcuts";
import { Sidebar } from "@/components/sidebar";
import { SiteFooter } from "@/components/site-footer";
import { Terminal } from "@/components/terminal";
import "./globals.css";

// Tinos matches Times New Roman metric for metric, so the page looks the same
// on phones that do not ship Times.
const serif = Tinos({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-tinos",
  display: "swap",
});

const mono = Courier_Prime({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-courier-prime",
  display: "swap",
});

const title = "Abdul Moiz Hussain | Backend engineer, Go and MERN";
const description =
  "Backend engineer working in Go and the MERN stack. APIs, real-time systems, background workers and the React interfaces that use them.";

export const metadata: Metadata = {
  metadataBase: new URL("https://abdulmoizhussain.com"),
  title: { default: title, template: "%s | Abdul Moiz Hussain" },
  description,
  openGraph: { title, description, url: "/", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a22" },
  ],
};

// Runs before first paint so a saved theme never flashes the wrong colours.
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("amh:theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="site">
          <Sidebar />
          <main id="main" tabIndex={-1}>
            {children}
            <SiteFooter />
          </main>
        </div>
        <Terminal />
        <Shortcuts />
      </body>
    </html>
  );
}
