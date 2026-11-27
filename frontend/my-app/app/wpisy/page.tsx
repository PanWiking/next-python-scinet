import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_POSTS } from "../data/posts";
import { PostsBrowser } from "./PostsBrowser";

export const metadata: Metadata = {
  title: "Wpisy",
  description: "Przeglądaj zamockowane wpisy i artykuły tematyczne w serwisie SciNet Polska.",
};

export default function WpisyPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Baza publikacji
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Przeglądanie wpisów
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Poniżej znajduje się {MOCK_POSTS.length} przykładowych wpisów. Możesz filtrować
            je po kategorii, wyszukiwać po słowach kluczowych oraz rozwijać pełną treść.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          ← Powrót na stronę główną
        </Link>
      </div>

      <PostsBrowser posts={MOCK_POSTS} />
    </main>
  );
}
