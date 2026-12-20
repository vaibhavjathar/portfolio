import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { OWNER } from "@/lib/data";
import Navigation from "@/components/Navigation";
import AIAgent from "@/components/AIAgent";
import { site } from "@/lib/site";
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
    <html lang="en">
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
        <Navigation />
        {children}
        <AIAgent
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
