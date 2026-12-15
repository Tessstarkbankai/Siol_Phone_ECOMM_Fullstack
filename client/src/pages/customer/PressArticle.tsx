import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PRESS_ARTICLES, formatPressDate } from "@/config/press";

export function PressArticlePage() {
  const { slug } = useParams();
  const article = PRESS_ARTICLES.find((a) => a.slug === slug);

  useEffect(() => {
    document.title = article ? `${article.title} | SiOL Press & Media` : "Article not found | SiOL";
    window.scrollTo(0, 0);
  }, [article]);

  const backLink = (
    <Link
      to="/press-media"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071e3] hover:underline"
    >
      <ArrowLeft className="h-4 w-4" />
      Back to Press &amp; Media
    </Link>
  );

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#1d1d1f]">Article not found</h1>
        <p className="text-neutral-500">This press report may have been moved or removed.</p>
        {backLink}
      </div>
    );
  }

  const more = PRESS_ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] antialiased">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
        {backLink}
        <p className="mt-6 text-sm text-neutral-500">
          {formatPressDate(article.date)}
          {article.source ? ` · ${article.source}` : ""}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">{article.title}</h1>
        <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{article.excerpt}</p>

        <div className="mt-8 overflow-hidden rounded-2xl bg-neutral-100">
          <img src={article.image} alt="" className="max-h-[28rem] w-full object-cover" />
        </div>

        <div className="mt-8 space-y-5 text-base sm:text-[17px] leading-relaxed text-neutral-700">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-neutral-200 bg-neutral-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-xl font-semibold mb-6">More press reports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {more.map((a) => (
                <Link
                  key={a.slug}
                  to={`/press-media/${a.slug}`}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white hover:shadow-md transition-shadow"
                >
                  <div className="h-40 overflow-hidden bg-neutral-100">
                    <img
                      src={a.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-neutral-500">{formatPressDate(a.date)}</p>
                    <h3 className="mt-1 text-sm font-semibold leading-snug line-clamp-2">{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default PressArticlePage;
