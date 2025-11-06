import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { chapters } from "../../../data/chapters";

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export default function ChapterDetail({ params }: { params: { slug: string } }) {
  const chapter = chapters.find((c) => c.slug === params.slug);
  if (!chapter) return notFound();
  return (
    <article className="prose dark:prose-invert max-w-none">
      <h1>{chapter.title}</h1>
      <ReactMarkdown>{chapter.contentMarkdown}</ReactMarkdown>
    </article>
  );
}
