"use client";

import { useState, type FormEvent } from "react";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  consent: false,
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!values.name.trim() || !values.email.trim() || !values.subject.trim() || !values.message.trim()) {
      setError("Uzupełnij wszystkie wymagane pola formularza.");
      return;
    }

    if (!values.email.includes("@")) {
      setError("Podaj poprawny adres e-mail.");
      return;
    }

    if (!values.consent) {
      setError("Zaznacz zgodę na przetwarzanie danych w celu odpowiedzi na wiadomość.");
      return;
    }

    setError(null);
    setSubmittedData(values);
    setValues(initialValues);
  };

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/30 sm:p-8">
        <h2 className="text-xl font-semibold text-emerald-950 dark:text-emerald-200">
          Dziękujemy za wiadomość!
        </h2>
        <p className="mt-2 text-sm leading-6 text-emerald-900 dark:text-emerald-300">
          Twoje zgłoszenie od <strong>{submittedData.name}</strong> ({submittedData.email}) w
          sprawie „{submittedData.subject}” zostało zapisane. Odpowiemy najszybciej, jak to
          możliwe.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedData(null)}
          className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Wyślij kolejną wiadomość
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-8"
    >
      <div>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Formularz kontaktowy
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Wypełnij poniższe pola, aby wysłać wiadomość do naszego zespołu.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Imię i nazwisko *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            placeholder="Jan Kowalski"
            className="h-10 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
          >
            Adres e-mail *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            placeholder="jan.kowalski@example.com"
            className="h-10 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          Temat wiadomości *
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={(event) => setValues({ ...values, subject: event.target.value })}
          placeholder="Np. Pytanie dotyczące wpisu lub współpracy"
          className="h-10 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          Wiadomość *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
          placeholder="Napisz, w czym możemy Ci pomóc..."
          className="w-full rounded-xl border border-zinc-300 bg-zinc-50 p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => setValues({ ...values, consent: event.target.checked })}
          className="mt-1 h-4 w-4 rounded border-zinc-300 accent-zinc-900 dark:border-zinc-700 dark:accent-zinc-100"
        />
        <label
          htmlFor="contact-consent"
          className="text-xs leading-5 text-zinc-600 dark:text-zinc-400"
        >
          Wyrażam zgodę na kontakt zwrotny w odpowiedzi na przesłane zapytanie.
        </label>
      </div>

      <button
        type="submit"
        className="inline-flex h-11 w-full items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:w-auto"
      >
        Wyślij wiadomość
      </button>
    </form>
  );
}
