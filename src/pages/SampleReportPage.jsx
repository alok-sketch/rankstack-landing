import { useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, FileSearch } from 'lucide-react';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/usePageMeta';
import { BrandIcon } from '../components/Logo';

const CATEGORY_SCORES = [
  { name: 'Page structure', yours: 64, competitor: 92 },
  { name: 'Metadata & canonicals', yours: 88, competitor: 86 },
  { name: 'Structured data (JSON-LD)', yours: 20, competitor: 85 },
  { name: 'AI answer clarity (GEO)', yours: 45, competitor: 81 },
];

const ALL_CHECKS = [
  {
    category: 'Metadata',
    check: 'Title tag keyword & intent alignment',
    yours: '54 chars — clear match',
    competitor: '58 chars — clear match',
    priority: 'Passed',
    status: 'pass',
    action: 'Keep current title tag.',
  },
  {
    category: 'Structured data',
    check: 'FAQPage JSON-LD schema',
    yours: 'Not detected',
    competitor: 'Valid JSON-LD (6 Q&As)',
    priority: 'High',
    status: 'gap',
    action: 'Add FAQPage schema matching visible page FAQs.',
  },
  {
    category: 'AI clarity',
    check: 'Direct answer summary under H1',
    yours: 'Buried in paragraph 4',
    competitor: '2-sentence direct answer at top',
    priority: 'High',
    status: 'gap',
    action: 'Move a crisp 2–3 sentence summary directly beneath your H1.',
  },
  {
    category: 'AI clarity',
    check: 'HTML comparison table',
    yours: 'Prose paragraphs only',
    competitor: 'Structured 4-column HTML table',
    priority: 'High',
    status: 'gap',
    action: 'Convert plan/feature bullets into a clean semantic <table>.',
  },
  {
    category: 'Technical',
    check: 'Core content in raw SSR HTML',
    yours: 'Present in initial HTML',
    competitor: 'Present in initial HTML',
    priority: 'Passed',
    status: 'pass',
    action: 'No action required.',
  },
  {
    category: 'Technical',
    check: 'AI search bots allowed (OAI-SearchBot, PerplexityBot)',
    yours: 'Allowed in robots.txt',
    competitor: 'Allowed in robots.txt',
    priority: 'Passed',
    status: 'pass',
    action: 'Keep AI search crawlers unblocked.',
  },
  {
    category: 'Structured data',
    check: 'SoftwareApplication / Product schema',
    yours: 'Missing',
    competitor: 'Present with offer & category',
    priority: 'Medium',
    status: 'gap',
    action: 'Add SoftwareApplication JSON-LD block to head.',
  },
  {
    category: 'Structure',
    check: 'Question-shaped H2 headings',
    yours: '1 of 6 headings',
    competitor: '4 of 7 headings',
    priority: 'Medium',
    status: 'gap',
    action: 'Rewrite vague H2s to mirror buyer search questions.',
  },
  {
    category: 'Metadata',
    check: 'Self-referencing canonical tag',
    yours: 'Valid',
    competitor: 'Valid',
    priority: 'Passed',
    status: 'pass',
    action: 'No action required.',
  },
  {
    category: 'Metadata',
    check: 'Open Graph image & social card tags',
    yours: 'og:image missing',
    competitor: 'Complete OG + Twitter cards',
    priority: 'Medium',
    status: 'gap',
    action: 'Add 1200×630 og:image and og:description metadata.',
  },
  {
    category: 'Structure',
    check: 'Heading hierarchy (single H1, nested H2–H3)',
    yours: 'Clean H1 → H2 → H3',
    competitor: 'Clean H1 → H2 → H3',
    priority: 'Passed',
    status: 'pass',
    action: 'No action required.',
  },
];

function Badge({ status, label }) {
  if (status === 'pass') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
        <CheckCircle2 className="h-3.5 w-3.5" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
      <AlertTriangle className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

export function SampleReportPage({ onRunAuditClick }) {
  usePageMeta({
    title: 'Sample Gap Report — RankStack SEO & GEO Audit',
    description:
      'Explore an example RankStack side-by-side SEO and GEO audit report comparing page structure, metadata, schema, and AI answer clarity.',
    path: '/sample-report',
  });

  const [filter, setFilter] = useState('all');

  const filteredChecks = ALL_CHECKS.filter((item) => {
    if (filter === 'gaps') return item.status === 'gap';
    if (filter === 'passed') return item.status === 'pass';
    return true;
  });

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#EAE6E1] pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#18181B]">
              <BrandIcon className="h-3.5 w-3.5" />
              <span>Sample data</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
              Full Sample Gap Report
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[#52525B]">
              Example comparison between <span className="font-mono text-sm text-[#18181B]">yoursite.com/pricing</span> and{' '}
              <span className="font-mono text-sm text-[#18181B]">competitor.com/pricing</span> across SEO and AI search signals.
            </p>
          </div>

          <button
            type="button"
            onClick={onRunAuditClick}
            className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
          >
            <span>Run your own audit</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Summary KPI cards + Signal coverage chart */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
            {[
              { label: 'Page parity', value: '55 / 100', sub: 'vs 86 competitor' },
              { label: 'Checks passed', value: '5', sub: 'Out of 11 total' },
              { label: 'High priority gaps', value: '3', sub: 'Fix these first' },
              { label: 'Medium gaps', value: '3', sub: 'Quick follow-ups' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#EAE6E1] bg-white p-5"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  {stat.label}
                </span>
                <p className="mt-2 font-mono text-2xl font-bold text-[#18181B]">{stat.value}</p>
                <p className="mt-1 text-xs text-[#52525B]">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileSearch className="h-4 w-4 text-[#EE8137]" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#18181B]">
                  Pillar Parity Breakdown
                </h2>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#52525B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#F5A66B]" />
                  Your page
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#18181B]" />
                  Competitor
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {CATEGORY_SCORES.map((cat) => (
                <div key={cat.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#18181B]">{cat.name}</span>
                    <span className="font-mono text-[#52525B]">
                      {cat.yours}% vs {cat.competitor}%
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#FAF9F6] border border-[#EAE6E1]">
                      <div
                        className="h-full rounded-full bg-[#F5A66B]"
                        style={{ width: `${cat.yours}%` }}
                      />
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE6E1]/60">
                      <div
                        className="h-full rounded-full bg-[#18181B]/75"
                        style={{ width: `${cat.competitor}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#18181B]">All Checks &amp; Recommended Fixes</h2>
          <div className="inline-flex rounded-xl border border-[#EAE6E1] bg-white p-1">
            {[
              { id: 'all', label: `All (${ALL_CHECKS.length})` },
              { id: 'gaps', label: `Gaps (${ALL_CHECKS.filter((c) => c.status === 'gap').length})` },
              { id: 'passed', label: `Passed (${ALL_CHECKS.filter((c) => c.status === 'pass').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#FFF3EB] text-[#18181B]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop table */}
        <div className="mt-4 hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  Check
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  Your page
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  Competitor
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  Fix guidance
                </th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  Priority
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE6E1]">
              {filteredChecks.map((row) => (
                <tr key={row.check} className="hover:bg-[#FAF9F6]/60">
                  <td className="px-5 py-4">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
                      {row.category}
                    </span>
                    <span className="text-sm font-semibold text-[#18181B]">{row.check}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-[#52525B]">{row.yours}</td>
                  <td className="px-5 py-4 text-sm text-[#18181B]">{row.competitor}</td>
                  <td className="px-5 py-4 text-sm text-[#52525B]">{row.action}</td>
                  <td className="px-5 py-4 text-right">
                    <Badge status={row.status} label={row.priority} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-4 space-y-3 md:hidden">
          {filteredChecks.map((row) => (
            <div key={row.check} className="rounded-2xl border border-[#EAE6E1] bg-white p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96B22]">
                    {row.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#18181B]">{row.check}</h3>
                </div>
                <Badge status={row.status} label={row.priority} />
              </div>
              <div className="mt-3 space-y-1.5 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-xs">
                <p>
                  <strong className="text-[#52525B]">Your page:</strong> {row.yours}
                </p>
                <p>
                  <strong className="text-[#52525B]">Competitor:</strong> {row.competitor}
                </p>
                <p>
                  <strong className="text-[#52525B]">Next step:</strong> {row.action}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#EE8137]/25 bg-[#FFF3EB] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#18181B]">Want to learn why these checks matter?</h2>
            <p className="mt-1 text-sm text-[#52525B]">
              Read our breakdown of SEO vs GEO and how AI search crawlers read your pages.
            </p>
          </div>
          <Link
            to="/seo-geo"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#EE8137] px-4 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
          >
            Read SEO &amp; GEO guide
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

