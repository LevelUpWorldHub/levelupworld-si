import type { Metadata } from "next";
import Link from "next/link";
import { SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "LevelUpWorld | Level Up World LLC", template: "%s | LevelUpWorld" },
  description:
    "Level Up World LLC builds secure, governed autonomous AI agents. Browse the hackathon projects and tools we are building.",
  openGraph: {
    title: "LevelUpWorld | Level Up World LLC",
    description: "Secure, governed autonomous AI agents and the projects we are building.",
    url: SITE_ORIGIN,
    siteName: "LevelUpWorld",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <nav className="top" aria-label="Main">
          <Link className="brand" href="/">
            LevelUp<span>World</span>
          </Link>
          <div>
            <Link className="l" href="/projects">
              Work
            </Link>
            <Link className="l" href="/about">
              About
            </Link>
          </div>
        </nav>
        <main id="main">{children}</main>
        <footer>
          <p>
            &copy; 2026 Level Up World LLC, Vancouver, WA. All rights reserved.
          </p>
          <p>
            <a href="https://github.com/LevelUpWorldHub" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href="https://www.youtube.com/@LevelUpWorld-e2p"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
