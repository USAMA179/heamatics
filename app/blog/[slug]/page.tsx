"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { articles } from "../articles";

const articleImages: Record<string, string[]> = {
  "iron-deficiency-anemia": [
    "https://images.pexels.com/photos/5721694/pexels-photo-5721694.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/7659566/pexels-photo-7659566.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "thalassemia-regular-transfusions": [
    "https://images.pexels.com/photos/8471971/pexels-photo-8471971.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/3786129/pexels-photo-3786129.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "who-should-not-donate": [
    "https://images.pexels.com/photos/6823562/pexels-photo-6823562.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/7659578/pexels-photo-7659578.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "dengue-low-platelets": [
    "https://images.pexels.com/photos/8460347/pexels-photo-8460347.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/5910957/pexels-photo-5910957.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "heart-disease-and-donation": [
    "https://images.pexels.com/photos/7659574/pexels-photo-7659574.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/6129237/pexels-photo-6129237.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "understanding-cbc-report": [
    "https://images.pexels.com/photos/8460340/pexels-photo-8460340.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/5721903/pexels-photo-5721903.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "blood-groups-compatibility": [
    "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "transfusion-reactions-safety": [
    "https://images.pexels.com/photos/9088745/pexels-photo-9088745.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/6129684/pexels-photo-6129684.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "cancer-chemotherapy-transfusions": [
    "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/7108244/pexels-photo-7108244.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "preparing-for-major-surgery": [
    "https://images.pexels.com/photos/8460124/pexels-photo-8460124.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/5452194/pexels-photo-5452194.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "plasma-platelets-whole-blood": [
    "https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/4047158/pexels-photo-4047158.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "benefits-regular-heamatics-donor": [
    "https://images.pexels.com/photos/8088375/pexels-photo-8088375.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/3957989/pexels-photo-3957989.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
};

export default function ArticlePage() {
  const pathname = usePathname();
  const slugFromPath = pathname?.split("/").filter(Boolean).pop() ?? "";
  const normalizedSlug = decodeURIComponent(slugFromPath).toLowerCase();
  const article = articles.find((a) => a.slug.toLowerCase() === normalizedSlug);

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-red-50 text-zinc-900">
        <header className="w-full bg-blue-900 py-3 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
          Article not found on heamatics.
        </header>
        <main className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
          <p className="text-sm text-zinc-700 sm:text-base">
            We could not find this article. Please go back to the home page and choose a topic again.
          </p>
          <p className="mt-2 text-xs text-zinc-500 sm:text-sm">Requested slug: {normalizedSlug}</p>
          <div className="mt-4">
            <Link
              href="/"
              className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-700 hover:border-red-400 hover:text-red-800"
            >
              ← Back to heamatics home
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-red-50 text-zinc-900">
      <header className="w-full bg-blue-900 py-3 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        Ask trusted questions about blood, diseases and transfusions &mdash; and get answers from qualified experts on
        heamatics.
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-4 text-xs text-zinc-600 sm:text-sm">
          <Link href="/" className="rounded-full border border-red-200 px-3 py-1 hover:border-red-400 hover:text-red-700">
            ← Back to home
          </Link>
          <Link
            href="/#contact"
            className="rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-red-700"
          >
            Contact heamatics
          </Link>
        </nav>

        <article className="mt-8 rounded-3xl bg-white p-0 shadow-md shadow-red-100 sm:overflow-hidden">
          {articleImages[article.slug]?.[0] && (
            <div className="relative h-52 w-full overflow-hidden sm:h-64">
              <img
                src={articleImages[article.slug][0]}
                alt={article.title}
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-red-100 sm:text-xs">
                    heamatics insight
                  </p>
                  <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl lg:text-3xl">{article.title}</h1>
                </div>
                <span className="hidden rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-red-700 sm:inline">
                  Blood health article
                </span>
              </div>
            </div>
          )}

          <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
            {!articleImages[article.slug]?.[0] && (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-red-600 sm:text-xs">
                  Blood article
                </p>
                <h1 className="mt-2 text-2xl font-bold text-zinc-900 sm:text-3xl">{article.title}</h1>
              </>
            )}
            <p className="mt-3 text-sm text-zinc-700 sm:text-base">{article.summary}</p>

            <section className="mt-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900 sm:text-base">Key benefits</h2>
              <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-zinc-700 sm:text-sm">
                {article.details.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-800 sm:text-base">
              {article.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </section>

            {articleImages[article.slug]?.[1] && (
              <section className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-red-50 p-4 text-xs text-zinc-700 sm:text-sm">
                  <h2 className="text-sm font-semibold text-red-700 sm:text-base">Visual snapshot</h2>
                  <p className="mt-1">
                    Images and diagrams like these can be used on patient education posters, clinic TV screens or
                    social media posts to spread awareness about this topic.
                  </p>
                </div>
                <div className="flex gap-3">
                  <img
                    src={articleImages[article.slug][1]}
                    alt={article.title}
                    className="h-28 w-1/2 rounded-2xl object-cover sm:h-32"
                    loading="lazy"
                  />
                  {articleImages[article.slug][2] && (
                    <img
                      src={articleImages[article.slug][2]}
                      alt={article.title}
                      className="h-28 w-1/2 rounded-2xl object-cover sm:h-32"
                      loading="lazy"
                    />
                  )}
                </div>
              </section>
            )}

            <section className="mt-8 rounded-2xl bg-red-50 px-4 py-4 text-xs text-zinc-800 sm:px-5 sm:py-5 sm:text-sm">
              <h2 className="text-sm font-semibold text-red-700 sm:text-base">Talk to a doctor about this topic</h2>
              <p className="mt-1">
                The information on heamatics is for general education only. For personal advice based on your reports
                and medicines, please contact your own doctor or a specialist.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link
                  href="/#question-form"
                  className="rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-red-700"
                >
                  Ask a question on heamatics
                </Link>
                <Link
                  href="/#contact"
                  className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-700 hover:border-red-400 hover:text-red-800"
                >
                  View contact information
                </Link>
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
