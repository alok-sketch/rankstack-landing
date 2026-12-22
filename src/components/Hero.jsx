import { Sparkles, ArrowUpRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { AuditForm } from './AuditForm';
import { BrandIcon } from './Logo';
import { Link } from '../lib/router';

const PREVIEW_BARS = [
  { label: 'Structure', yours: 62, comp: 91 },
  { label: 'Metadata', yours: 88, comp: 86 },
  { label: 'Schema', yours: 24, comp: 84 },
  { label: 'AI Clarity', yours: 45, comp: 79 },
];

const PREVIEW_ITEMS = [
  {
    title: 'Add FAQPage & Product JSON-LD schema',
    detail: 'Competitor defines 3 structured entities; your page has 0.',
    status: 'gap',
    badge: 'High priority',
  },
  {
    title: 'Expand comparison section under H2',
    detail: 'Missing direct feature table that AI answers cite.',
    status: 'gap',
    badge: 'Quick win',
  },
  {
    title: 'Title tag & meta description length',
    detail: '54 chars / 148 chars — clean match for SERP display.',
    status: 'pass',
    badge: 'Passed',
  },
];

export function Hero({ auditData, onAuditComplete, heroInputRef, previewRef }) {
  const yourHost = auditData?.yourHost || 'yoursite.com/pricing';
  const compHost = auditData?.competitorHost || 'competitor.com/pricing';
  const isLiveAudit = Boolean(auditData);

  return (
    <section className="relative overflow-hidden border-b border-[#EAE6E1] bg-warm-grid pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20">
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#FFF3EB] opacity-90 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top copy & action */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#18181B]">
            <Sparkles className="h-3.5 w-3.5 text-[#EE8137]" />
            <span>SEO + AI search audit</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.035em] text-[#18181B] sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
            Find the gaps.{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Fix what matters first.</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 right-0 -z-0 h-3 rounded-sm bg-[#FFF3EB] sm:bottom-1.5 sm:h-4"
              />
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            Compare your page side by side against top-ranking competitors and get a prioritised fix list in seconds. RankStack inspects page structure, metadata, JSON-LD schema, and AI search crawler access in one clean report.
          </p>
        </div>

        {/* Audit Action Form */}
        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <AuditForm
            idPrefix="hero"
            inputRefExternal={heroInputRef}
            onAuditComplete={onAuditComplete}
          />
          <p className="mt-3 text-center text-xs text-[#52525B]">
            No signup required · Instant side-by-side preview · Built for SEO &amp; AI answers
          </p>
        </div>

        {/* Visual: White report preview with a soft orange glow */}
        <div ref={previewRef} className="relative mx-auto mt-12 max-w-4xl sm:mt-14">
          {/* Soft orange glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(ellipse_at_center,_#FFF3EB_0%,_rgba(238,129,55,0.22)_45%,_transparent_75%)] blur-2xl"
          />

          <div className="relative rounded-2xl border border-[#EAE6E1] bg-white p-5 shadow-[0_20px_60px_-15px_rgba(24,24,27,0.08)] sm:p-7">
            {/* Report Header */}
            <div className="flex flex-col justify-between gap-3 border-b border-[#EAE6E1] pb-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EB] px-2.5 py-1 font-semibold text-[#18181B]">
                  <BrandIcon className="h-3.5 w-3.5" />
                  {isLiveAudit ? 'Live audit preview' : 'Gap report preview'}
                </span>
                <span className="font-mono text-[#18181B]">{yourHost}</span>
                <span className="text-[#52525B]">vs</span>
                <span className="font-mono text-[#52525B]">{compHost}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="text-right">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-[#52525B]">
                    Page parity
                  </span>
                  <span className="font-mono text-lg font-bold text-[#18181B]">55 / 100</span>
                </div>
                <Link
                  to="/sample-report"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#EAE6E1] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#18181B] transition-colors hover:border-[#EE8137]"
                >
                  Sample
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#FFF3EB] px-2.5 py-1.5 text-xs font-semibold text-[#18181B] transition-colors hover:bg-[#EE8137]"
                >
                  Open App
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Report Body: Chart + Prioritised Fix List */}
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* Left: Pillar score bars */}
              <div className="rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-4 md:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Signal coverage
                  </span>
                  <div className="flex items-center gap-3 text-[11px] text-[#52525B]">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-sm bg-[#F5A66B]" />
                      You
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-sm bg-[#18181B]" />
                      Competitor
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-3.5">
                  {PREVIEW_BARS.map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium text-[#18181B]">{bar.label}</span>
                        <span className="font-mono text-[11px] text-[#52525B]">
                          {bar.yours}% vs {bar.comp}%
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAE6E1]">
                          <div
                            className="h-full rounded-full bg-[#F5A66B] transition-all duration-500"
                            style={{ width: `${bar.yours}%` }}
                          />
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE6E1]/70">
                          <div
                            className="h-full rounded-full bg-[#18181B]/75 transition-all duration-500"
                            style={{ width: `${bar.comp}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Top prioritised actions */}
              <div className="flex flex-col justify-between gap-2.5 md:col-span-7">
                <div className="flex items-center justify-between px-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Prioritised fix list
                  </span>
                  <span className="text-xs font-medium text-[#52525B]">Ordered by impact</span>
                </div>

                {PREVIEW_ITEMS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#EAE6E1] bg-white p-3.5 transition-colors hover:border-[#EE8137]/45"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FAF9F6] font-mono text-[11px] font-semibold text-[#52525B] border border-[#EAE6E1]">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#18181B]">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[#52525B]">{item.detail}</p>
                      </div>
                    </div>

                    {item.status === 'pass' ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#047857]">
                        <CheckCircle2 className="h-3 w-3" />
                        {item.badge}
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                        <AlertTriangle className="h-3 w-3" />
                        {item.badge}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

