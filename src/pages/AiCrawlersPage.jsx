import { ArrowRight, Bot, ShieldAlert } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/usePageMeta';

const BOT_TABLE = [
  {
    bot: 'Googlebot',
    owner: 'Google',
    purpose: 'Core Search indexing & AI Overviews',
    recommendation: 'Allow',
  },
  {
    bot: 'Bingbot',
    owner: 'Microsoft',
    purpose: 'Bing Search & Copilot citations',
    recommendation: 'Allow',
  },
  {
    bot: 'OAI-SearchBot',
    owner: 'OpenAI',
    purpose: 'ChatGPT Search links & live citations',
    recommendation: 'Allow',
  },
  {
    bot: 'PerplexityBot',
    owner: 'Perplexity',
    purpose: 'Perplexity answer retrieval & citations',
    recommendation: 'Allow',
  },
  {
    bot: 'Claude-SearchBot',
    owner: 'Anthropic',
    purpose: 'Claude web search & source citations',
    recommendation: 'Allow',
  },
  {
    bot: 'GPTBot / ClaudeBot / Google-Extended',
    owner: 'OpenAI / Anthropic / Google',
    purpose: 'Model pre-training (separate from live search)',
    recommendation: 'Optional (based on policy)',
  },
];

export function AiCrawlersPage({ onRunAuditClick }) {
  usePageMeta({
    title: 'AI Crawlers & robots.txt Guide for GEO Search | RankStack',
    description:
      'Learn how to separate AI search citation bots from model training bots in robots.txt and avoid RFC 9309 inheritance traps.',
    path: '/ai-crawlers',
  });

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'SEO & GEO Guide', to: '/seo-geo' },
            { label: 'AI Crawlers & robots.txt' },
          ]}
        />

        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#18181B]">
            <Bot className="h-3.5 w-3.5 text-[#EE8137]" />
            Technical GEO Guide
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl">
            AI search bots vs training bots: how to configure robots.txt
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
            Many sites accidentally block AI citations because they treat every AI user-agent the same or overlook RFC 9309 group inheritance. Keep AI search and citation bots unblocked while managing training crawlers separately.
          </p>
          <p className="mt-3 text-xs text-[#52525B]">
            By <strong className="text-[#18181B]">Screaming Pancakes Engineering</strong> · Last updated December 22, 2026
          </p>
        </header>

        {/* Bot Directory Table */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#18181B]">
            Which crawlers affect Google Search and AI citations?
          </h2>
          <div className="mt-5 hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    User-Agent
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Platform
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Role
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Guidance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6E1]">
                {BOT_TABLE.map((row) => (
                  <tr key={row.bot}>
                    <td className="px-5 py-4 font-mono text-sm font-bold text-[#18181B]">{row.bot}</td>
                    <td className="px-5 py-4 text-sm text-[#52525B]">{row.owner}</td>
                    <td className="px-5 py-4 text-sm text-[#52525B]">{row.purpose}</td>
                    <td className="px-5 py-4 text-right">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          row.recommendation === 'Allow'
                            ? 'bg-[#ECFDF5] text-[#047857]'
                            : 'bg-[#FFF3EB] text-[#B45309]'
                        }`}
                      >
                        {row.recommendation}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 space-y-3 md:hidden">
            {BOT_TABLE.map((row) => (
              <div key={row.bot} className="rounded-2xl border border-[#EAE6E1] bg-white p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[#18181B]">{row.bot}</span>
                  <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 font-semibold text-[#047857]">
                    {row.recommendation}
                  </span>
                </div>
                <p className="mt-2 text-[#52525B]">{row.owner} — {row.purpose}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RFC 9309 & CDN Blockers */}
        <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#18181B]">
              Avoid RFC 9309 inheritance traps
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Under RFC 9309, a named <span className="font-mono">User-agent: OAI-SearchBot</span> block ignores the <span className="font-mono">User-agent: *</span> disallows. Always repeat private <span className="font-mono">Disallow: /api/</span> or <span className="font-mono">/admin/</span> rules inside every named agent block.
            </p>
          </div>

          <div className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
              <Bot className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#18181B]">
              Check CDN &amp; WAF bot rules
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Even with a clean <span className="font-mono">robots.txt</span>, aggressive Bot Fight Mode or WAF challenges at your CDN edge can return 403s to AI search bots. Verify verified search crawlers are permitted.
            </p>
          </div>
        </section>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#EE8137]/25 bg-[#FFF3EB] p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#18181B]">
              Test your live robots.txt and generate an optimised template
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              RankStack inspects all 5 search bots and 4 training crawlers automatically.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/visibility-guide"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6E1] bg-white px-4 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
            >
              Online Visibility Guide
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
