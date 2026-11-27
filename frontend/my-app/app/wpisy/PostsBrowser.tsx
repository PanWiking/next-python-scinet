"use client";

import { useMemo, useState } from "react";
import type { MockPost } from "../data/posts";

interface PostsBrowserProps {
  posts: MockPost[];
}

export function PostsBrowser({ posts }: PostsBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Wszystkie");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedPostId, setExpandedPostId] = useState<number | null>(posts[0]?.id ?? null);

  const categories = useMemo(
    () => ["Wszystkie", ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "Wszystkie" || post.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query)
      );
    });
  }, [posts, searchQuery, selectedCategory]);

  const togglePost = (id: number) => {
    setExpandedPostId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label htmlFor="posts-search" className="sr-only">
            Szukaj wpisów
          </label>
          <input
            id="posts-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Szukaj po tytule, autorze lub treści..."
            className="h-10 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400 sm:max-w-sm"
          />
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Wyświetlono {filteredPosts.length} z {posts.length} wpisów
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtruj według kategorii">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Brak wpisów spełniających podane kryteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Wszystkie");
              setSearchQuery("");
            }}
            className="mt-3 text-sm font-medium text-zinc-600 underline underline-offset-4 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Wyczyść filtry
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => {
            const isExpanded = expandedPostId === post.id;

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-medium text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                      {post.category}
                    </span>
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">
                    Autor: {post.author}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                  {post.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>

                {isExpanded && (
                  <div className="mt-4 border-t border-zinc-100 pt-4 text-sm leading-7 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                    {post.content}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => togglePost(post.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center rounded-full border border-zinc-200 px-4 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    {isExpanded ? "Zwiń treść" : "Czytaj całość"}
                  </button>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    Wpis #{post.id}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
