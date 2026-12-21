import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { OWNER } from "@/lib/data";
import Navigation from "@/components/Navigation";
import AIAgent from "@/components/AIAgent";
import { site } from "@/lib/site";
const sans = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--geist",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--code",
});
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: OWNER.name + " — " + OWNER.title,
    template: "%s | Vaibhav Jathar",
  },
  description:
    "Engineering portfolio of Vaibhav Jathar. Explore AI approval workflows, local computer vision and offline machine learning through code, case studies and browser demos.",
  authors: [{ name: OWNER.name, url: OWNER.linkedin }],
  openGraph: { type: "website", siteName: OWNER.name },
  twitter: { card: "summary" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + " " + mono.variable}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: OWNER.name,
              url: site,
              jobTitle: "AI Intern",
              worksFor: { "@type": "Organization", name: "Zycus" },
              sameAs: [OWNER.linkedin, OWNER.github],
            }),
          }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navigation />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <AIAgent
          hosted={Boolean(
            process.env.VERCEL && process.env.GROQ_API_KEY?.trim(),
          )}
          useMLX={Boolean(
            !process.env.VERCEL &&
            process.env.PORTFOLIO_MLX_PYTHON &&
            process.env.PORTFOLIO_MLX_CACHE &&
            process.platform === "darwin",
          )}
        />
      </body>
    </html>
  );
}
