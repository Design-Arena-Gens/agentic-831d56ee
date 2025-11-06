import Link from "next/link";
import { chapters } from "../../data/chapters";

export default function ChaptersPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Chapters</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {chapters.map((c) => (
          <Link key={c.slug} href={`/chapters/${c.slug}`} className="block rounded-lg border p-4 hover:shadow-sm transition">
            <div className="font-medium mb-1">{c.title}</div>
            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">{c.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
