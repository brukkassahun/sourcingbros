import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { SEO } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { articles, getCategories } from "@/lib/articles";
import Reveal from "@/components/Reveal";
import { BreadcrumbSchema } from "@/components/StructuredData";

const ARTICLES_PER_PAGE = 12;

export const metadata = {
  title: SEO.pages.resources.title,
  description: SEO.pages.resources.description,
  alternates: { canonical: "/resources" },
  openGraph: {
    title: SEO.pages.resources.title,
    description: SEO.pages.resources.description,
    url: `${SEO.organization.url}/resources`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "China Sourcing Guides & Resources — SourcingBros",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: SEO.pages.resources.title,
    description: SEO.pages.resources.description,
  },
};

export default function ResourcesPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const currentPage = Math.max(1, parseInt(searchParams.page || "1", 10) || 1);
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const page = Math.min(currentPage, totalPages);
  const start = (page - 1) * ARTICLES_PER_PAGE;
  const pageArticles = articles.slice(start, start + ARTICLES_PER_PAGE);

  const pageNumbers: (number | "...")[] = [];
  const maxVisible = 5;
  if (totalPages <= maxVisible + 2) {
    for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);
  } else {
    pageNumbers.push(1);
    if (page > 3) pageNumbers.push("...");
    const startNum = Math.max(2, page - 1);
    const endNum = Math.min(totalPages - 1, page + 1);
    for (let i = startNum; i <= endNum; i++) pageNumbers.push(i);
    if (page < totalPages - 2) pageNumbers.push("...");
    pageNumbers.push(totalPages);
  }

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", path: "/" },
        { name: "Resources", path: "/resources" },
      ]} />

      {/* Hero */}
      <section className="bg-navy-gradient text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24">
          <span className="eyebrow-light">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Resources & Guides
          </span>
          <h1 className="display-lg mt-5">
            China Sourcing Guides
            <span className="block text-gold">& Resources</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/60">
            Expert guides on sourcing from China — from finding reliable factories to negotiating
            prices, ensuring quality, handling shipping, and avoiding common mistakes. Free resources
            for global importers and businesses.
          </p>
          <p className="mt-3 font-sans text-[11px] font-bold uppercase tracking-wider text-white/40">
            {articles.length} articles · Updated regularly
          </p>
        </div>
      </section>

      {/* Articles grid */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          {/* Category filters */}
          <div className="mb-8 flex flex-wrap gap-2">
            {getCategories().map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-line bg-white px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-wider text-navy/70"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 100}>
                <Link
                  href={`/resources/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={article.heroImage}
                      alt={article.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-navy">
                      {article.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Clock className="h-3 w-3" /> {article.readTime}
                    </div>
                    <h2 className="mt-3 font-display text-lg font-bold leading-snug text-navy group-hover:text-gold">
                      {article.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{article.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                      Read Article <ArrowRight className="h-3 w-3" strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
              {/* Previous button */}
              {page > 1 ? (
                <Link
                  href={page === 2 ? "/resources" : `/resources?page=${page - 1}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-navy transition-colors hover:border-gold/40 hover:text-gold"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                </Link>
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line/50 bg-white/50 text-muted/40">
                  <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                </span>
              )}

              {/* Page numbers */}
              {pageNumbers.map((num, idx) =>
                num === "..." ? (
                  <span key={`ellipsis-${idx}`} className="px-2 text-muted">
                    ...
                  </span>
                ) : (
                  <Link
                    key={num}
                    href={num === 1 ? "/resources" : `/resources?page=${num}`}
                    className={`flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 font-sans text-sm font-bold transition-colors ${
                      num === page
                        ? "border-gold bg-gold text-navy"
                        : "border-line bg-white text-navy hover:border-gold/40 hover:text-gold"
                    }`}
                    aria-label={`Page ${num}`}
                    aria-current={num === page ? "page" : undefined}
                  >
                    {num}
                  </Link>
                )
              )}

              {/* Next button */}
              {page < totalPages ? (
                <Link
                  href={`/resources?page=${page + 1}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-navy transition-colors hover:border-gold/40 hover:text-gold"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line/50 bg-white/50 text-muted/40">
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </span>
              )}
            </nav>
          )}

          {/* Page info */}
          {totalPages > 1 && (
            <p className="mt-4 text-center font-sans text-[11px] font-bold uppercase tracking-wider text-muted">
              Page {page} of {totalPages} · {articles.length} articles total
            </p>
          )}
        </div>
      </section>

      {/* SEO content block */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-line bg-cream p-8 sm:p-12">
            <h2 className="display-md text-navy">Learn How to Source from China</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Sourcing products from China can transform your business — lower costs, wider product
                range, and direct access to the world's manufacturing powerhouse. But without the right
                knowledge, it can also be risky. Our <strong className="text-navy">China sourcing guides</strong>
                cover everything you need to know, from finding reliable factories to shipping your goods.
              </p>
              <p>
                Whether you're a first-time importer or an experienced buyer, these resources will help
                you navigate the complexities of <strong className="text-navy">China procurement</strong> —
                supplier verification, price negotiation, quality inspection, export documentation,
                shipping methods, and customs clearance. Written by sourcing professionals with years of
                on-the-ground experience in Guangzhou, Shenzhen, and across China's manufacturing hubs.
              </p>
              <p>
                Have a question that's not covered here?{" "}
                <a
                  href={whatsappLink("Hello! I have a question about sourcing from China.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-gold hover:underline"
                >
                  Message us on WhatsApp
                </a>{" "}
                — we're happy to help.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
