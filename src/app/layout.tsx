import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Yaldevi } from "next/font/google";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/content/site";
import "./globals.css";

const yaldevi = Yaldevi({ subsets: ["latin"], weight: "700", variable: "--font-yaldevi", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.shortName}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ecf1f9", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${yaldevi.variable} ${hanken.variable}`} data-scroll-behavior="smooth">
      <body>
        <Header />
        <main id="main">{children}</main>
        <Contact />
        <WhatsAppButton />
      </body>
    </html>
  );
}
