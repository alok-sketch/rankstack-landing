import {
  BarChart3,
  Layers,
  FileCode2,
  Tags,
  Bot,
  Lightbulb,
  CalendarClock,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { Reveal } from './Reveal';

const CHART_COLUMNS = [
  { label: 'Headings', value: 78 },
  { label: 'Meta', value: 92 },
  { label: 'Schema', value: 32 },
  { label: 'Depth', value: 64 },
  { label: 'Entities', value: 48 },
];

export function FeaturesBento() {
  return (
    <section id="features" className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
              Features
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
              What does a RankStack SEO and GEO audit check?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B]">
              Core technical and structural comparisons today, with automated AI visibility tracking on the roadmap.
            </p>
          </div>
        </Reveal>

        {/* Bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Large Gap Report card */}
          <Reveal className="md:col-span-4" delay={0}>
            <article className="card-hover flex h-full flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#18181B]">
                    Gap Report
                  </h3>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[#52525B]">
                    Every audit distils dozens of page checks into one clear score and an ordered queue of fixes ranked by effort and upside.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#047857]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Core report
                </span>
              </div>

              {/* Mini bar chart & status pills */}
              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-4 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-7">
                  <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-[#52525B]">
                    <span>Pillar parity (%)</span>
                    <span className="font-mono text-[#18181B]">vs top competitor</span>
                  </div>
                  <div className="flex h-28 items-end gap-2.5">
                    {CHART_COLUMNS.map((col) => (
                      <div key={col.label} className="flex flex-1 flex-col items-center gap-1.5">
                        <div className="flex h-20 w-full items-end rounded-md bg-[#EAE6E1]/70 p-0.5">
                          <div
                            className="w-full rounded-[4px] bg-[#F5A66B]"
                            style={{ height: `${col.value}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-[#52525B]">{col.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:col-span-5">
                  <div className="flex items-center justify-between rounded-lg border border-[#EAE6E1] bg-white px-3 py-2 text-xs">
                    <span className="font-medium text-[#18181B]">Schema coverage</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-semibold text-[#B45309]">
                      <AlertTriangle className="h-3 w-3" />
                      Gap
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#EAE6E1] bg-white px-3 py-2 text-xs">
                    <span className="font-medium text-[#18181B]">Heading order</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                      <CheckCircle2 className="h-3 w-3" />
                      Passed
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#EAE6E1] bg-white px-3 py-2 text-xs">
                    <span className="font-medium text-[#18181B]">FAQ coverage</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-semibold text-[#B45309]">
                      <AlertTriangle className="h-3 w-3" />
                      Gap
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Page structure */}
          <Reveal className="md:col-span-2" delay={60}>
            <article className="card-hover flex h-full flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.015em] text-[#18181B]">
                  Page structure
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Inspect H1–H3 hierarchy, section cadence, and content depth against competing pages.
                </p>
              </div>
              <div className="mt-5 space-y-1.5 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 font-mono text-[11px] text-[#52525B]">
                <div className="flex justify-between">
                  <span>H1 → H2 → H3</span>
                  <span className="font-semibold text-[#047857]">Valid</span>
                </div>
                <div className="flex justify-between">
                  <span>Sections</span>
                  <span className="text-[#18181B]">6 vs 9</span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Metadata */}
          <Reveal className="md:col-span-3" delay={100}>
            <article className="card-hover flex h-full flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <Tags className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.015em] text-[#18181B]">
                  Metadata
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Compare title tags, meta descriptions, canonical tags, and social previews to spot truncated or missing signals.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="rounded-md border border-[#EAE6E1] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[#18181B]">
                  title: 54c
                </span>
                <span className="rounded-md border border-[#EAE6E1] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[#18181B]">
                  canonical: self
                </span>
                <span className="rounded-md border border-[#EAE6E1] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[#B45309]">
                  og:image missing
                </span>
              </div>
            </article>
          </Reveal>

          {/* Structured data */}
          <Reveal className="md:col-span-3" delay={140}>
            <article className="card-hover flex h-full flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-6">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <FileCode2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.015em] text-[#18181B]">
                  Structured data
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  See exactly which JSON-LD schema types competitors publish—like FAQPage, Product, or SoftwareApplication—that you lack.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 font-mono font-medium text-[#047857]">
                  Organization
                </span>
                <span className="rounded-full bg-[#FFFBEB] px-2.5 py-1 font-mono font-medium text-[#B45309]">
                  + FAQPage needed
                </span>
              </div>
            </article>
          </Reveal>

          {/* Coming soon cards */}
          {[
            {
              icon: Bot,
              title: 'AI crawler checks',
              body: 'Verify robots.txt and rendering accessibility for GPTBot, PerplexityBot, and ClaudeBot.',
            },
            {
              icon: Lightbulb,
              title: 'Content ideas',
              body: 'Turn missing subtopics and unanswered buyer questions into ready-to-write section briefs.',
            },
            {
              icon: CalendarClock,
              title: 'Monthly tracking',
              body: 'Re-run comparisons automatically each month and get notified when competitors ship changes.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} className="md:col-span-2" delay={180 + idx * 50}>
                <article className="card-hover flex h-full flex-col rounded-2xl border border-[#EAE6E1] bg-white p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#FFF3EB] px-2.5 py-1 text-[11px] font-semibold text-[#B45309]">
                      Coming soon
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-[-0.015em] text-[#18181B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

