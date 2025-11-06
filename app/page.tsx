import Link from "next/link";
import { chapters } from "../data/chapters";

export default function HomePage() {
  const topChapters = chapters.slice(0, 4);
  return (
    <div className="space-y-10">
      <section className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold">Class 12 Biotechnology ? NEET Preparation</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Concise theory notes, solved NEET PYQs, and practice questions. Search, filter, and revise quickly.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/chapters" className="px-4 py-2 rounded-md bg-black text-white dark:bg-white dark:text-black">Browse Chapters</Link>
          <Link href="/pyq" className="px-4 py-2 rounded-md border">Start PYQs</Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Quick Start: Core Chapters</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topChapters.map((c) => (
            <Link key={c.slug} href={`/chapters/${c.slug}`} className="block rounded-lg border p-4 hover:shadow-sm transition">
              <div className="font-medium mb-1">{c.title}</div>
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">{c.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-lg border p-4">
        <h3 className="font-semibold mb-2">How to use</h3>
        <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li>Read theory for each chapter (key points, diagrams explained).</li>
          <li>Practice PYQs with filters for year/topic/difficulty and get solutions.</li>
          <li>Bookmark questions locally to revise later (no login needed).</li>
        </ul>
      </section>
    </div>
  );
}
