import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

const geist = localFont({
  src: "./fonts/Geist.woff2",
  variable: "--font-geist",
  display: "swap",
  weight: "100 900",
});

const bricolage = localFont({
  src: "./fonts/Bricolage.woff2",
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
});

const description =
  "Portfolio of Muhammad Zia Khalil (MZK), a BS Artificial Intelligence student at UCP Lahore and aspiring AI Engineer building intelligent applications, software, and automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MZK | Muhammad Zia Khalil, AI Student and Aspiring AI Engineer",
    template: "%s | MZK",
  },
  description,
  applicationName: "MZK Portfolio",
  authors: [{ name: profile.name, url: profile.github }],
  keywords: [
    "Muhammad Zia Khalil",
    "MZK",
    "AI Engineer",
    "Artificial Intelligence student",
    "UCP Lahore",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    title: "MZK | Muhammad Zia Khalil",
    description,
    siteName: "MZK Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MZK | Muhammad Zia Khalil",
    description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1efea" },
    { media: "(prefers-color-scheme: dark)", color: "#101113" },
  ],
};

/* Runs before first paint so the wrong theme never flashes. */
const themeScript = `(function(){try{var t=localStorage.getItem('mzk-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        {/* Future phase: mount the chatbot here (e.g. <ChatWidget />) without touching the page sections. */}
      </body>
    </html>
  );
}
