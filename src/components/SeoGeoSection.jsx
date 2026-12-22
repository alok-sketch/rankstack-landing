import { Search, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Link } from '../lib/router';

export function SeoGeoSection() {
  return (
    <section className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
              SEO &amp; GEO
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
              What is the difference between SEO and GEO?
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* SEO Card */}
          <Reveal delay={0}>
            <article className="card-hover flex h-full flex-col rounded-2xl border border-[#EAE6E1] bg-white p-7">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <Search className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D96B22]">
                    Search Engine Optimization
                  </span>
                  <h3 className="text-xl font-bold text-[#18181B]">SEO</h3>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                SEO helps pages appear in search results when buyers look up your product, category, or problem.
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#EAE6E1] pt-5 text-sm text-[#18181B]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                  Clean title tags, headings, and canonical signals
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                  Strong topic coverage matching searcher intent
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                  Rich schema markup for enhanced snippets
                </li>
              </ul>
            </article>
          </Reveal>

          {/* GEO Card */}
          <Reveal delay={80}>
            <article className="card-hover flex h-full flex-col rounded-2xl border border-[#EAE6E1] bg-white p-7">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D96B22]">
                    Generative Engine Optimization
                  </span>
                  <h3 className="text-xl font-bold text-[#18181B]">GEO</h3>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                GEO aims to get your pages cited and mentioned directly inside AI-generated answers and summaries.
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#EAE6E1] pt-5 text-sm text-[#18181B]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                  Clear, quotable definitions and direct summaries
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                  Structured entities and machine-readable facts
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#047857]" />
                  Consistent Q&amp;A blocks that models can extract
                </li>
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-7 text-center">
            <p className="text-sm font-medium text-[#52525B]">
              <span className="font-semibold text-[#18181B]">The two overlap heavily:</span> clear structure, complete answers, and clean structured data lift both search rankings and AI citations.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#D96B22]">
              <Link to="/seo-geo" className="inline-flex items-center gap-1 hover:underline">
                Read SEO &amp; GEO guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/visibility-guide" className="inline-flex items-center gap-1 hover:underline">
                How to be visible online <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/ai-crawlers" className="inline-flex items-center gap-1 hover:underline">
                AI crawler rules <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

