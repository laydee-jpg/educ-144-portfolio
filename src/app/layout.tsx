import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { author, portfolio } from "@/content/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${author.name} · EDUC 144 Assessment Portfolio`, template: `%s · ${author.name} · EDUC 144` },
  description: `${portfolio.subject} ${portfolio.term} assessment portfolio for ${author.course}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="portfolio" className={`${inter.variable} ${lora.variable}`}>
      <body className="min-h-screen bg-base-200 font-sans text-base-content antialiased">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-10 focus:outline-none sm:px-6 sm:py-14">
          {children}
        </main>
        <footer className="border-t border-base-300 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>{author.name} · {author.program} · {author.course}</p>
            <p>
              <Link href="/tap" className="link link-primary">Term Assessment Plan</Link> ·{" "}
              <Link href="/appendix" className="link link-primary">Appendix</Link> ·{" "}
              <Link href="/ai-use" className="link link-primary">AI Use Note</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
