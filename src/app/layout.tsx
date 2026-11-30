import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { author, portfolio } from "@/content/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: `${author.name} · EDUC 144 Assessment Portfolio`, template: `%s · ${author.name} · EDUC 144` },
  description: `${portfolio.subject} ${portfolio.term} assessment portfolio for ${author.course}.`,
};

const footerLinks = [
  { href: "/introduction", label: "Introduction" },
  { href: "/tap", label: "Term Assessment Plan" },
  { href: "/appendix", label: "Appendix" },
  { href: "/ai-use", label: "AI Use Note" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="portfolio" className={`${inter.variable} ${newsreader.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="mx-auto max-w-page px-4 pb-20 pt-10 focus:outline-none sm:px-6 sm:pt-14 lg:px-8">
          {children}
        </main>
        <footer className="border-t border-line bg-white">
          <div className="mx-auto grid max-w-page gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-end lg:px-8">
            <div>
              <p className="font-serif text-xl text-plum">{author.name}</p>
              <p className="mt-1 text-sm text-ink-muted">
                {author.program} · {author.course} · {portfolio.subject}, {portfolio.term}
              </p>
            </div>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-ink font-medium">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
