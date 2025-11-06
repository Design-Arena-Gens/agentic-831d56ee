import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Class 12 Biotechnology | NEET Prep",
  description: "Theory notes, PYQs, and practice for Class 12 Biotechnology (NEET).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="mx-auto container px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg">NEET BioTech 12</Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/chapters" className="hover:underline">Chapters</Link>
              <Link href="/pyq" className="hover:underline">PYQ Bank</Link>
              <a href="https://agentic-831d56ee.vercel.app" className="hover:underline" target="_blank" rel="noreferrer">Live</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto container px-4 py-8">{children}</main>
        <footer className="border-t mt-14 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Built for NEET prep ? Class 12 Biotechnology
        </footer>
      </body>
    </html>
  );
}
