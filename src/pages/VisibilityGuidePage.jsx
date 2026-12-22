import { ArrowRight, CheckCircle2, Globe, Search, Sparkles, Users } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/usePageMeta';

const VISIBILITY_PILLARS = [
  {
    icon: Globe,
    title: '1. Make every page readable in raw HTML',
    summary:
      'Search crawlers and AI retrieval bots inspect initial HTML first. Pre-render core copy, headings, and tables so nothing critical depends on client-side JavaScript.',
  },
  {
    icon: Search,
    title: '2. Answer exact buyer questions upfront',
    summary:
      'Open each key page with a 2–3 sentence direct answer under your H1, then use question-shaped H2 headings and HTML comparison tables.',
  },
  {
    icon: Sparkles,
    title: '3. Connect structured data to visible facts',
    summary:
      'Publish valid Organization, Product or SoftwareApplication, and FAQPage JSON-LD matching the exact text visitors see on the page.',
  },
  {
    icon: Users,
    title: '4. Build consistent off-site brand mentions',
    summary:
      'AI engines frequently cite third-party roundups, reviews, comparisons, and community discussions—even outside the organic top 10.',
  },
];

const CHANNEL_MATRIX = [
  {
    channel: 'Google Organic & AI Overviews',
    whatDrivesIt: 'Fast SSR HTML, intent-matched H1/H2s, clean internal links, helpful depth',
    firstFix: 'Compare your target page against #1–#3 SERP winners in RankStack',
  },
  {
    channel: 'ChatGPT Search & Perplexity',
    whatDrivesIt: 'OAI-SearchBot & PerplexityBot access, upfront answers, HTML tables, brand mentions',
    firstFix: 'Verify search bots are unblocked in robots.txt and edge WAF rules',
  },
  {
    channel: 'Bing & Copilot Answers',
    whatDrivesIt: 'Bingbot crawlability, IndexNow/sitemap freshness, clear entity schema',
    firstFix: 'Submit your XML sitemap in Bing Webmaster Tools and inspect AI Performance',
  },
  {
    channel: 'Third-Party AI Citations',
    whatDrivesIt: 'Mentions on category roundups, comparison guides, documentation, and communities',
    firstFix: 'List your product accurately where buyers compare alternatives',
  },
];

const FAQS = [
  {
    q: 'How do I make my website visible on both Google and AI search?',
    a: 'Start by ensuring your core page content is rendered in initial raw HTML, allow search bots (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot) in robots.txt, write direct answers under question-shaped headings, and compare your page against top competitors to fix missing schema or depth.',
  },
  {
    q: 'Why is my business invisible online even with a good website?',
    a: 'Common invisible blockers include client-side-only JavaScript rendering (crawlers see an empty shell), missing canonical tags, vague headlines without buyer keywords, zero structured data, or blocking AI search bots at the CDN or robots.txt level.',
  },
  {
    q: 'How long does it take to see visibility improvements?',
    a: 'Technical fixes like unblocking bots, adding canonicals, and pre-rendering HTML can be indexed within days to a couple of weeks. Competitive ranking and AI citation gains typically build over 30–90 days as you close content gaps and earn brand mentions.',
  },
];

export function VisibilityGuidePage({ onRunAuditClick }) {
  usePageMeta({
    title: 'How to Be Visible Online on Google & AI Search | RankStack',
    description:
      'Step-by-step guide to getting your website found online across Google Search, AI Overviews, ChatGPT, and Perplexity without gimmicks.',
    path: '/visibility-guide',
  });

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'SEO & GEO Guide', to: '/seo-geo' },
            { label: 'How to be visible online' },
          ]}
        />

        <header className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#18181B]">
            Online Visibility Guide
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl">
            How to be visible online on Google and AI search
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
            Being visible online today means showing up in both organic search results and AI-generated answers. To win both, keep core copy in raw HTML, allow search and AI citation bots, structure clear answers around buyer questions, and fix the gaps where competitors are ahead.
          </p>
          <p className="mt-3 text-xs text-[#52525B]">
            By <strong className="text-[#18181B]">Screaming Pancakes Engineering</strong> · Last updated December 22, 2026
          </p>
        </header>

        {/* 4 Pillars */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#18181B]">
            What are the four pillars of online visibility?
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {VISIBILITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-hover rounded-2xl border border-[#EAE6E1] bg-white p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#18181B]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{item.summary}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Channel Matrix */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#18181B]">
            Where do customers discover websites online?
          </h2>
          <div className="mt-5 hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Discovery channel
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Primary signals
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    First practical step
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6E1]">
                {CHANNEL_MATRIX.map((row) => (
                  <tr key={row.channel}>
                    <td className="px-5 py-4 text-sm font-bold text-[#18181B]">{row.channel}</td>
                    <td className="px-5 py-4 text-sm text-[#52525B]">{row.whatDrivesIt}</td>
                    <td className="px-5 py-4 text-sm text-[#18181B]">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                        {row.firstFix}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 space-y-3 md:hidden">
            {CHANNEL_MATRIX.map((row) => (
              <div key={row.channel} className="rounded-2xl border border-[#EAE6E1] bg-white p-4 text-xs">
                <h3 className="text-sm font-bold text-[#18181B]">{row.channel}</h3>
                <p className="mt-2 text-[#52525B]">
                  <strong className="text-[#18181B]">Signals:</strong> {row.whatDrivesIt}
                </p>
                <p className="mt-1.5 text-[#047857]">
                  <strong>First step:</strong> {row.firstFix}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#18181B]">
            Common questions about getting visible online
          </h2>
          <div className="mt-5 space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-[#EAE6E1] bg-white p-6">
                <h3 className="text-base font-bold text-[#18181B]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal links + CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#EE8137]/25 bg-[#FFF3EB] p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#18181B]">
              Find out why competitors appear above you
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              Run a live side-by-side audit or inspect our technical checklist next.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/seo-checklist"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6E1] bg-white px-4 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
            >
              SEO &amp; GEO Checklist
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

