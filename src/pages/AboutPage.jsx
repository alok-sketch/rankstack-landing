import { Compass, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { Link } from '../lib/router';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Priorities over checklists',
    body: 'Site owners do not need another 100-row spreadsheet. Every report highlights the few page changes that close real competitive gaps.',
  },
  {
    icon: Layers,
    title: 'Built for search and AI together',
    body: 'RankStack compares the structural, metadata, and entity signals that power both Google organic rankings and AI citations.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest, public-page analysis',
    body: 'No dark patterns, no fake traffic estimates, and no required analytics OAuth just to inspect a public URL.',
  },
];

const ROADMAP = [
  {
    phase: 'Phase 1 · Live now',
    title: 'Core landing & public launch',
    detail: 'Establish SEO and GEO visibility, publish methodology guides, and gather early user feedback.',
  },
  {
    phase: 'Phase 2 · In build',
    title: 'Live page comparison engine',
    detail: 'Real-time HTML fetching, heading & schema diffing, and prioritised fix export.',
  },
  {
    phase: 'Phase 3 · Upcoming Pro',
    title: 'AI crawler & monthly tracking',
    detail: 'Automated monthly re-audits, edge bot verification, and multi-competitor benchmarks.',
  },
];

export function AboutPage({ onRunAuditClick }) {
  usePageMeta({
    title: 'About RankStack — A Screaming Pancakes Product',
    description:
      'Why we are building RankStack: helping website owners see where competitors are ahead in SEO and AI search and what to fix first.',
    path: '/about',
  });

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#18181B]">
            A Screaming Pancakes Product
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl">
            Taking the guesswork out of SEO and AI search.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
            Most site owners know their product inside out, yet lose clicks and AI citations to competitors who simply structured their pages better. RankStack turns messy page diagnostics into one clear starting point.
          </p>
        </div>

        {/* Principles */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="card-hover rounded-2xl border border-[#EAE6E1] bg-white p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#18181B]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{item.body}</p>
              </article>
            );
          })}
        </div>

        {/* Roadmap */}
        <div className="mt-14 rounded-2xl border border-[#EAE6E1] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#18181B]">How we are rolling out RankStack</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROADMAP.map((step) => (
              <div key={step.phase} className="rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-5">
                <span className="font-mono text-xs font-semibold text-[#D96B22]">{step.phase}</span>
                <h3 className="mt-2 text-base font-bold text-[#18181B]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRunAuditClick}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] hover:bg-[#D96B22]"
          >
            Try the audit preview
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/contact"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6E1] bg-white px-5 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}

