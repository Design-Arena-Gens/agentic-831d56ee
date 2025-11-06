"use client";

import { useEffect, useMemo, useState } from "react";
import { pyqs as allPyqs, type Pyq, type Difficulty } from "../../data/pyq";

const unique = <T,>(arr: T[]) => Array.from(new Set(arr));

export default function PyqPage() {
  const [query, setQuery] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [difficulties, setDifficulties] = useState<Difficulty[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("neet_biotech_bookmarks") || "[]");
      setBookmarks(new Set(saved));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("neet_biotech_bookmarks", JSON.stringify(Array.from(bookmarks)));
  }, [bookmarks]);

  const topicOptions = useMemo(() => unique(allPyqs.map((q) => q.topic)).sort(), []);
  const yearOptions = useMemo(() => unique(allPyqs.map((q) => q.year)).sort((a, b) => b - a), []);
  const diffOptions: Difficulty[] = ["Easy", "Moderate", "Hard"];

  const filtered = useMemo(() => {
    return allPyqs.filter((q) => {
      if (query && !q.question.toLowerCase().includes(query.toLowerCase())) return false;
      if (topics.length && !topics.includes(q.topic)) return false;
      if (years.length && !years.includes(q.year)) return false;
      if (difficulties.length && !difficulties.includes(q.difficulty)) return false;
      return true;
    });
  }, [query, topics, years, difficulties]);

  const toggleArray = <T,>(arr: T[], value: T) =>
    arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];

  const setAnswer = (q: Pyq, idx: number) => setAnswers((a) => ({ ...a, [q.id]: idx }));
  const toggleBookmark = (id: string) =>
    setBookmarks((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">NEET PYQ Bank</h1>

      <div className="rounded-lg border p-4 grid gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-md border px-3 py-2"
          placeholder="Search questions..."
        />

        <div className="grid md:grid-cols-3 gap-3">
          <div>
            <div className="font-medium mb-2">Topics</div>
            <div className="flex flex-wrap gap-2">
              {topicOptions.map((t) => (
                <button
                  key={t}
                  onClick={() => setTopics((cur) => toggleArray(cur, t))}
                  className={`px-3 py-1.5 rounded-full border text-sm ${topics.includes(t) ? "bg-black text-white dark:bg-white dark:text-black" : ""}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="font-medium mb-2">Years</div>
            <div className="flex flex-wrap gap-2">
              {yearOptions.map((y) => (
                <button
                  key={y}
                  onClick={() => setYears((cur) => toggleArray(cur, y))}
                  className={`px-3 py-1.5 rounded-full border text-sm ${years.includes(y) ? "bg-black text-white dark:bg-white dark:text-black" : ""}`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="font-medium mb-2">Difficulty</div>
            <div className="flex flex-wrap gap-2">
              {diffOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulties((cur) => toggleArray(cur, d))}
                  className={`px-3 py-1.5 rounded-full border text-sm ${difficulties.includes(d) ? "bg-black text-white dark:bg-white dark:text-black" : ""}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="px-3 py-2 rounded-md border"
            onClick={() => {
              setQuery("");
              setTopics([]);
              setYears([]);
              setDifficulties([]);
            }}
          >
            Reset Filters
          </button>
          <div className="text-sm text-gray-600 dark:text-gray-300">{filtered.length} questions</div>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((q) => {
          const selected = answers[q.id];
          const correct = selected !== undefined && selected === q.answerIndex;
          return (
            <div key={q.id} className="rounded-lg border p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  <span className="mr-2">Year: {q.year}</span>
                  <span className="mr-2">Topic: {q.topic}</span>
                  <span>Difficulty: {q.difficulty}</span>
                </div>
                <button
                  onClick={() => toggleBookmark(q.id)}
                  className={`text-sm px-2 py-1 rounded border ${bookmarks.has(q.id) ? "bg-yellow-400 text-black" : ""}`}
                >
                  {bookmarks.has(q.id) ? "Bookmarked" : "Bookmark"}
                </button>
              </div>
              <div className="mt-2 font-medium">{q.question}</div>
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                {q.options.map((op, idx) => (
                  <button
                    key={idx}
                    onClick={() => setAnswer(q, idx)}
                    className={`text-left px-3 py-2 rounded-md border hover:bg-gray-50 dark:hover:bg-gray-800 ${
                      selected === idx ? "ring-2 ring-black dark:ring-white" : ""
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}. {op}
                  </button>
                ))}
              </div>
              {selected !== undefined && (
                <div className={`mt-3 rounded-md p-3 text-sm ${correct ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
                  {correct ? "Correct!" : `Incorrect. Correct answer: ${String.fromCharCode(65 + q.answerIndex)}`}
                  <div className="mt-2 text-gray-700 dark:text-gray-300">{q.explanation}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
