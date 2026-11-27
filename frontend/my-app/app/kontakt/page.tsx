import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Dane kontaktowe oraz klasyczny formularz kontaktowy serwisu SciNet Polska.",
};

export default function KontaktPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Jesteśmy do dyspozycji
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Kontakt
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Skontaktuj się z nami bezpośrednio lub wyślij wiadomość za pomocą klasycznego
            formularza kontaktowego.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          ← Powrót na stronę główną
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <aside className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-1">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Dane kontaktowe
          </h2>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Odpowiadamy na wiadomości w dni robocze w godzinach 9:00–17:00.
          </p>

          <dl className="space-y-4 pt-2 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                E-mail
              </dt>
              <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                kontakt@scinet.pl
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Telefon
              </dt>
              <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                +48 22 123 45 67
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Adres biura
              </dt>
              <dd className="mt-1 text-zinc-700 dark:text-zinc-300">
                ul. Przykładowa 12/4
                <br />
                00-001 Warszawa
              </dd>
            </div>
          </dl>
        </aside>

        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
