import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-8 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>© 2026 SciNet Polska. Wszelkie prawa zastrzeżone.</p>
        <div className="flex items-center gap-5">
          <Link href="/" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Strona główna
          </Link>
          <Link href="/wpisy" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Wpisy
          </Link>
          <Link href="/kontakt" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Kontakt
          </Link>
        </div>
      </div>
    </footer>
  );
}
