import { CheckCircle2, Search, Sparkles, Bot, FileCode2, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { Link } from '../lib/router';
import { Breadcrumbs } from '../components/Breadcrumbs';

const COMPARISON_ROWS = [
  {
    dimension: 'Primary goal',
    seo: 'Rank in organic search results (blue links & snippets)',
    geo: 'Get cited & recommended inside AI-generated answers',
    overlap: 'Both reward clear intent matching and authoritative answers',
  },
  {
    dimension: 'Crawlers involved',
    seo: 'Googlebot, Bingbot',
    geo: 'OAI-SearchBot, Claude-SearchBot, PerplexityBot (+ Google/Bing)',
    overlap: 'Allow search bots in robots.txt and edge WAF rules',
  },
  {
    dimension: 'Content formatting',
    seo: 'Clear H1–H3 structure, title tags, internal links',
    geo: 'Direct-answer lead blocks, question H2s, HTML comparison tables',
    overlap: 'Human-readable structure beats keyword stuffing every time',
  },
  {
    dimension: 'HTML & Rendering',
    seo: 'Fast page load, clean canonical tags, SSR HTML',
    geo: 'Core text present in initial raw HTML (not JS-only)',
    overlap: 'Server-rendered semantic HTML ensures zero blind spots',
  },
  {
    dimension: 'Off-page trust',
    seo: 'Quality referring domains & editorial links',
    geo: 'Brand mentions across roundups, comparisons, and communities',
    overlap: 'Consistent entity identity across the web builds both',
  },
];

export function SeoGeoPage({ onRunAuditClick }) {
  usePageMeta({
    title: 'SEO & GEO Guide — How Search and AI Citations Overlap | RankStack',
    description:
      'Learn how traditional SEO and Generative Engine Optimisation (GEO) work together, which bots matter, and what page signals drive both.',
    path: '/seo-geo',
  });

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'SEO & GEO Guide' },
          ]}
        />
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#18181B]">
            <Sparkles className="h-3.5 w-3.5 text-[#EE8137]" />
            Methodology &amp; Guide
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl">
            SEO &amp; GEO: Two halves of modern visibility.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
            Search engines index your page; generative AI engines synthesise and cite it. Winning both does not require gimmicks—it requires removing technical blockers and structuring clearer answers than your competitors.
          </p>
        </div>

        {/* Core takeaways */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: Search,
              title: 'SEO is the gatekeeper',
              body: 'AI search modes pull heavily from core web indexes. If your page is slow, uncrawlable, or lacks topical depth, AI engines rarely cite it.',
            },
            {
              icon: Bot,
              title: 'Search bots vs training bots',
              body: 'Separate search citation bots (OAI-SearchBot, PerplexityBot, Claude-SearchBot) from model training crawlers so you do not block citations by accident.',
            },
            {
              icon: FileCode2,
              title: 'Skip the gimmicks',
              body: 'Clear HTML tables, direct answers under H1/H2 headings, and raw server-rendered HTML consistently outperform bloated checklists.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="card-hover rounded-2xl border border-[#EAE6E1] bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#18181B]">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{card.body}</p>
              </article>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#18181B]">
            Where SEO and GEO differ—and where they overlap
          </h2>

          {/* Desktop table */}
          <div className="mt-5 hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Signal
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    SEO Focus
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    GEO Focus
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#047857]">
                    Shared Overlap
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6E1]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-5 py-4 text-sm font-bold text-[#18181B]">
                      {row.dimension}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#52525B]">{row.seo}</td>
                    <td className="px-5 py-4 text-sm text-[#52525B]">{row.geo}</td>
                    <td className="px-5 py-4 text-sm font-medium text-[#18181B]">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                        {row.overlap}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mt-5 space-y-3 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.dimension} className="rounded-2xl border border-[#EAE6E1] bg-white p-4">
                <h3 className="text-sm font-bold text-[#18181B]">{row.dimension}</h3>
                <div className="mt-2.5 space-y-2 text-xs text-[#52525B]">
                  <p>
                    <strong className="text-[#18181B]">SEO:</strong> {row.seo}
                  </p>
                  <p>
                    <strong className="text-[#18181B]">GEO:</strong> {row.geo}
                  </p>
                  <p className="rounded-lg bg-[#ECFDF5] p-2 font-medium text-[#047857]">
                    <strong>Overlap:</strong> {row.overlap}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topic Cluster Links */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            to="/visibility-guide"
            className="card-hover rounded-2xl border border-[#EAE6E1] bg-white p-5 transition-colors hover:border-[#EE8137]"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
              Pillar Guide
            </span>
            <h3 className="mt-1.5 text-base font-bold text-[#18181B]">
              How to be visible online →
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              Four practical pillars to get discovered across Google Search and AI engines.
            </p>
          </Link>

          <Link
            to="/seo-checklist"
            className="card-hover rounded-2xl border border-[#EAE6E1] bg-white p-5 transition-colors hover:border-[#EE8137]"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
              Actionable List
            </span>
            <h3 className="mt-1.5 text-base font-bold text-[#18181B]">
              Technical SEO &amp; GEO checklist →
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              12 concrete benchmarks for HTML rendering, schema, metadata, and passage clarity.
            </p>
          </Link>

          <Link
            to="/ai-crawlers"
            className="card-hover rounded-2xl border border-[#EAE6E1] bg-white p-5 transition-colors hover:border-[#EE8137]"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
              Bot Reference
            </span>
            <h3 className="mt-1.5 text-base font-bold text-[#18181B]">
              AI crawlers &amp; robots.txt →
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
              Separate search citation bots from training bots without RFC 9309 mistakes.
            </p>
          </Link>
        </div>

        {/* CTA Banner */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#EE8137]/25 bg-[#FFF3EB] p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#18181B]">
              Check how your page stacks up today
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              Compare your URL against a competitor and see your top SEO + GEO gaps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/sample-report"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6E1] bg-white px-4 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
            >
              View sample report
            </Link>
            <button
              type="button"
              onClick={onRunAuditClick}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] hover:bg-[#D96B22]"
            >
              Run free audit
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

