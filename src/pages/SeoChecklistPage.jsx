import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/usePageMeta';

const CHECKLIST_GROUPS = [
  {
    group: 'Technical & Rendering Foundations',
    items: [
      { check: 'Core copy rendered in initial raw HTML (SSR / SSG)', target: 'Not an empty JS shell' },
      { check: 'Self-referencing canonical URL tag', target: 'Matches exact HTTPS URL' },
      { check: 'XML sitemap submitted & linked in robots.txt', target: 'All indexable routes included' },
      { check: 'HTTPS enabled with fast time-to-first-byte', target: 'HTTP 200 without redirect chains' },
    ],
  },
  {
    group: 'Metadata & Structured Data',
    items: [
      { check: 'Unique descriptive <title> tag', target: '35–60 characters upfront' },
      { check: 'Compelling meta description', target: '110–158 characters' },
      { check: 'Open Graph & Twitter card tags with 1200×630 image', target: 'og:title, og:description, og:image' },
      { check: 'Valid JSON-LD matching visible page text', target: 'Organization, Product/App, FAQPage' },
    ],
  },
  {
    group: 'AI Search (GEO) & Passage Clarity',
    items: [
      { check: 'Single H1 + logical H2/H3 question headings', target: 'Mirror buyer follow-up queries' },
      { check: '2–3 sentence direct-answer summary below H1', target: 'Quotable without fluff' },
      { check: 'Real HTML <table> and structured lists', target: 'Scannable specs and comparisons' },
      { check: 'AI search bots allowed in robots.txt & CDN/WAF', target: 'OAI-SearchBot, PerplexityBot, Claude-SearchBot' },
    ],
  },
];

export function SeoChecklistPage({ onRunAuditClick }) {
  usePageMeta({
    title: 'Technical SEO & GEO Audit Checklist | RankStack',
    description:
      'Complete page-level SEO and GEO checklist covering raw HTML rendering, metadata, JSON-LD schema, AI search crawlers, and content structure.',
    path: '/seo-checklist',
  });

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'SEO & GEO Guide', to: '/seo-geo' },
            { label: 'SEO & GEO Checklist' },
          ]}
        />

        <header className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#18181B]">
            Actionable Checklist
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl">
            Technical SEO &amp; GEO checklist for every landing page
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
            Use this 12-point checklist before publishing or updating any commercial page. Every check below is inspected automatically when you compare your page against competitors in RankStack.
          </p>
          <p className="mt-3 text-xs text-[#52525B]">
            By <strong className="text-[#18181B]">Screaming Pancakes Engineering</strong> · Last updated December 22, 2026
          </p>
        </header>

        <div className="mt-10 space-y-8">
          {CHECKLIST_GROUPS.map((section) => (
            <section key={section.group} className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <h2 className="text-xl font-bold text-[#18181B]">{section.group}</h2>
              <div className="mt-4 hidden overflow-hidden rounded-xl border border-[#EAE6E1] md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                        Check
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                        Target benchmark
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE6E1]">
                    {section.items.map((row) => (
                      <tr key={row.check}>
                        <td className="px-4 py-3.5 text-sm font-medium text-[#18181B]">
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                            {row.check}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#52525B]">
                          {row.target}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 space-y-2.5 md:hidden">
                {section.items.map((row) => (
                  <div key={row.check} className="rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-xs">
                    <p className="font-semibold text-[#18181B]">{row.check}</p>
                    <p className="mt-1 font-mono text-[#52525B]">Target: {row.target}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#EE8137]/25 bg-[#FFF3EB] p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#18181B]">
              Check all 12 items automatically in 30 seconds
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              Also read our AI crawler breakdown to make sure your edge CDN is not blocking bots.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/ai-crawlers"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6E1] bg-white px-4 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
            >
              AI Crawler Guide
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
    </article>
  );
}

