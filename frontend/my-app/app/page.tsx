import Link from "next/link";
import { MOCK_POSTS } from "./data/posts";

export default function Home() {
  const latestPosts = MOCK_POSTS.slice(0, 2);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16">
      <section className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-12">
        <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Witamy w serwisie SciNet Polska
        </div>

        <h1 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Cześć! Miło Cię tu widzieć.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
          To jest strona główna naszej aplikacji zbudowanej w Next.js. Znajdziesz tutaj
          starannie przygotowane materiały w bazie wpisów oraz prosty formularz, dzięki
          któremu szybko się z nami skontaktujesz.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/wpisy"
            className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Przeglądaj wpisy
          </Link>
          <Link
            href="/kontakt"
            className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-300 bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            Przejdź do kontaktu
          </Link>
        </div>
      </section>

      <section aria-labelledby="sections-heading" className="grid gap-6 md:grid-cols-2">
        <h2 id="sections-heading" className="sr-only">
          Dostępne sekcje serwisu
        </h2>

        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Baza wiedzy
            </span>
            <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Przeglądanie wpisów
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Sprawdź 5 przygotowanych artykułów o architekturze aplikacji, projektowaniu
              interfejsów i pracy z Next.js oraz FastAPI. Możesz je filtrować po kategorii
              i wyszukiwać po treści.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/wpisy"
              className="text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
            >
              Otwórz listę wpisów →
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Wsparcie i pytania
            </span>
            <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Kontakt i formularz
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Masz pytanie, sugestię albo chcesz nawiązać współpracę? Skorzystaj z danych
              kontaktowych lub wypełnij klasyczny formularz wiadomości.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/kontakt"
              className="text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
            >
              Napisz wiadomość →
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="latest-posts-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2
            id="latest-posts-heading"
            className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Wybrane wpisy
          </h2>
          <Link
            href="/wpisy"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Zobacz wszystkie ({MOCK_POSTS.length})
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {latestPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                  {post.category}
                </span>
                <span>{post.publishedAt}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
