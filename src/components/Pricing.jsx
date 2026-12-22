import { Check, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Link } from '../lib/router';

const FREE_FEATURES = [
  'Free masked preview with parity score & gap counts',
  'Full 14+ check comparison & fix guidance for ₹19',
  'Indexing, canonical, broken links & AI bot audit',
  'Search Console (pos 5–20) matching & JSON-LD export',
];

const PRO_FEATURES = [
  'Multiple competitors per audit',
  'AI crawler access & visibility checks',
  'Content gap ideas & section briefs',
  'Automated monthly gap tracking',
];

export function Pricing({ onRunAuditClick }) {
  return (
    <section id="pricing" className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
              Pricing
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
              How much does RankStack cost?
            </h2>
            <p className="mt-3 text-base text-[#52525B]">
              Preview your parity score free. Unlock the full fix report for ₹19 per audit via Razorpay.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Free Card */}
          <Reveal delay={0}>
            <article className="card-hover flex h-full flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#18181B]">Pay per audit</h3>
                  <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
                    Available now
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-1.5 border-b border-dashed border-[#EAE6E1] pb-3">
                  <span className="font-mono text-3xl font-extrabold text-[#18181B]">₹19</span>
                  <span className="text-xs font-medium text-[#52525B]">/ unlocked report</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                  Run an audit and preview your parity score for free—pay ₹19 via Razorpay only when you want the full fix report.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#18181B]">
                  {FREE_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onRunAuditClick}
                className="mt-8 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
              >
                <span>Run free audit</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          </Reveal>

          {/* Pro Card */}
          <Reveal delay={80}>
            <article className="card-hover flex h-full flex-col justify-between rounded-2xl border-2 border-[#EE8137] bg-white p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#18181B]">Pro</h3>
                  <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                    Coming soon
                  </span>
                </div>

                {/* Price intentionally left blank until decided */}
                <div className="mt-4 h-9 border-b border-dashed border-[#EAE6E1]" aria-label="Pricing to be announced" />

                <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                  For teams tracking multiple pages, AI crawlers, and ongoing competitor changes every month.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#18181B]">
                  {PRO_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EE8137]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/pricing#pro-waitlist"
                className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-5 text-sm font-semibold text-[#18181B] transition-colors hover:border-[#EE8137] hover:bg-[#FFF3EB]"
              >
                Join Pro waitlist
              </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

