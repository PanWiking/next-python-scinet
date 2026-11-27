export interface MockPost {
  id: number;
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  content: string;
}

export const MOCK_POSTS: MockPost[] = [
  {
    id: 1,
    slug: "nowoczesne-aplikacje-nextjs-fastapi",
    title: "Jak połączyć Next.js z FastAPI w jednym projekcie",
    category: "Architektura",
    author: "Anna Kowalska",
    publishedAt: "24 listopada 2026",
    readTime: "4 min czytania",
    excerpt:
      "Praktyczne wprowadzenie do podziału odpowiedzialności pomiędzy szybkim backendem w Pythonie a warstwą interfejsu w React i Next.js.",
    content:
      "Połączenie Next.js po stronie frontendu oraz FastAPI na backendzie daje zespołom dużą elastyczność. Next.js odpowiada za renderowanie widoków, routing oraz optymalizację zasobów, natomiast FastAPI zapewnia wydajne API REST wraz z automatyczną walidacją danych dzięki bibliotece Pydantic. Kluczowe jest jasne zdefiniowanie kontraktów API oraz konfiguracja CORS dla środowiska deweloperskiego.",
  },
  {
    id: 2,
    slug: "dobre-praktyki-projektowania-interfejsow",
    title: "Spójność wizualna w aplikacjach webowych — od czego zacząć",
    category: "UI / UX",
    author: "Marek Nowak",
    publishedAt: "20 listopada 2026",
    readTime: "5 min czytania",
    excerpt:
      "Dlaczego wspólna nawigacja, przewidywalna typografia i czytelna hierarchia treści znacząco poprawiają komfort użytkownika.",
    content:
      "Spójny interfejs nie wymaga rozbudowanego systemu projektowego na starcie. Wystarczy konsekwentna paleta kolorów, powtarzalne odstępy, jednolity układ nagłówka oraz stopki, a także wyraźne stany aktywnych elementów nawigacji. Dzięki temu użytkownik od pierwszych sekund intuicyjnie rozumie strukturę serwisu i bez problemu przechodzi między kolejnymi podstronami.",
  },
  {
    id: 3,
    slug: "walidacja-formularzy-po-stronie-klienta",
    title: "Klasyczne formularze kontaktowe: prostota i dostępność",
    category: "Frontend",
    author: "Karolina Wiśniewska",
    publishedAt: "15 listopada 2026",
    readTime: "3 min czytania",
    excerpt:
      "Jak projektować formularze z czytelnymi etykietami, jasnymi komunikatami błędów oraz przyjaznym potwierdzeniem wysłania wiadomości.",
    content:
      "Dobry formularz kontaktowy powinien być krótki, zrozumiały i w pełni dostępny z poziomu klawiatury. Każde pole musi posiadać czytelną etykietę powiązaną atrybutem htmlFor, sensowny przykład w atrybucie placeholder oraz natychmiastową informację zwrotną po przesłaniu. Jasny komunikat sukcesu buduje zaufanie i potwierdza, że zgłoszenie zostało przyjęte.",
  },
  {
    id: 4,
    slug: "wydajnosc-react-server-components",
    title: "Komponenty serwerowe i klienckie w App Routerze",
    category: "Next.js",
    author: "Piotr Zieliński",
    publishedAt: "10 listopada 2026",
    readTime: "6 min czytania",
    excerpt:
      "Kiedy warto pozostawić komponent po stronie serwera, a w jakich sytuacjach niezbędne jest użycie dyrektywy 'use client'.",
    content:
      "W App Routerze wszystkie komponenty są domyślnie komponentami serwerowymi, co ogranicza ilość kodu JavaScript wysyłanego do przeglądarki. Interaktywne elementy — takie jak wyszukiwarki, filtry czy formularze z lokalnym stanem — wydzielamy do mniejszych komponentów klienckich. Takie podejście pozwala zachować wysoką wydajność przy pełnej interaktywności strony.",
  },
  {
    id: 5,
    slug: "bezpieczne-zarzadzanie-stanem-danych",
    title: "Mockowanie danych na etapie prototypowania frontendu",
    category: "Praktyka",
    author: "Tomasz Mazur",
    publishedAt: "4 listopada 2026",
    readTime: "4 min czytania",
    excerpt:
      "Jak przygotować realistyczne dane testowe w TypeScript, aby płynnie przejść od prototypu do docelowego API w FastAPI.",
    content:
      "Przygotowanie typowanych danych testowych w osobnym module pozwala rozwijać widoki niezależnie od gotowości endpointów backendowych. Gdy struktura interfejsu TypeScript odpowiada docelowym modelom Pydantic po stronie FastAPI, późniejsze zastąpienie mocków realnymi zapytaniami HTTP sprowadza się do podmiany warstwy pobierania danych.",
  },
];
