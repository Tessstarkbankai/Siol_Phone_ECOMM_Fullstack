import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { PRESS_ARTICLES, formatPressDate } from "@/config/press";

type SortKey = "newest" | "oldest" | "az";

// Varying heights give the grid the staggered (masonry) look
const CARD_HEIGHTS = ["h-[26rem]", "h-64", "h-80"];

export function PressMediaPage() {
  const [sort, setSort] = useState<SortKey>("newest");
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Press & Media | SiOL";
  }, []);

  const articles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRESS_ARTICLES.filter(
      (a) => !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q),
    );
    return list.sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      return sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
    });
  }, [sort, query]);

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] antialiased">
      {/* Hero */}
      <section className="relative h-48 sm:h-60 overflow-hidden bg-neutral-900">
        <img
          src="/policy-terms-hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative flex h-full items-center justify-center px-4">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">Press &amp; Media</h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:justify-end gap-3 mb-8">
          <select
            aria-label="Sort articles"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-11 rounded-md bg-[#1d1d1f] px-3 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="az">Title A–Z</option>
          </select>
          <div className="relative w-full sm:w-96">
            <input
              type="search"
              aria-label="Search articles"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="h-11 w-full rounded-md border border-neutral-300 bg-white pl-3 pr-10 text-sm outline-none focus:border-[#1d1d1f]"
            />
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          </div>
        </div>

        {/* Masonry grid */}
        {articles.length === 0 ? (
          <p className="py-20 text-center text-neutral-500">No articles match your search.</p>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {articles.map((a, i) => (
              <Link
                key={a.slug}
                to={`/press-media/${a.slug}`}
                className={`group relative mb-6 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-neutral-200 ${CARD_HEIGHTS[i % CARD_HEIGHTS.length]}`}
              >
                <img
                  src={a.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs font-medium">{formatPressDate(a.date)}</p>
                  <h2 className="mt-1 text-base sm:text-lg font-semibold uppercase leading-snug line-clamp-2">
                    {a.title}
                  </h2>
                  <span className="mt-3 inline-block rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white">
                    Read Article
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PressMediaPage;
