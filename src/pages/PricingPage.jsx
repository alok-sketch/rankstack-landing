import { useState } from 'react';
import { Check, ArrowRight, AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';

const FREE_ITEMS = [
  'Free parity score & gap summary preview',
  'Full side-by-side comparison & fix guidance for ₹19',
  'Indexing, canonical, broken links & AI bot checks',
  'Search Console (pos 5–20) matching & Markdown/JSON-LD export',
];

const PRO_ITEMS = [
  'Unlimited unlocked audits without per-report checkout',
  'AI search crawler verification (OAI-SearchBot, PerplexityBot)',
  'Content gap ideas & section blueprints',
  'Automated monthly re-audits & drift alerts',
];

const MATRIX_ROWS = [
  { feature: 'Side-by-side URL gap audit', free: 'Free preview · ₹19 unlock', pro: 'Included' },
  { feature: 'Structure, metadata & schema checks', free: 'Included on unlock', pro: 'Included' },
  { feature: 'Indexing, canonical & broken link checks', free: 'Included on unlock', pro: 'Included' },
  { feature: 'Search Console (pos 5–20) matching', free: 'Included on unlock', pro: 'Included' },
  { feature: 'Deployable robots.txt & JSON-LD export', free: 'Included on unlock', pro: 'Included' },
  { feature: 'Monthly tracking & alerts', free: '—', pro: 'Coming soon' },
];

export function PricingPage({ onRunAuditClick }) {
  usePageMeta({
    title: 'Pricing — ₹19 Per Audit & Pro Plans | RankStack',
    description:
      'Run a free preview audit and unlock full SEO & GEO fixes for ₹19 per report via Razorpay. Pro subscriptions coming soon.',
    path: '/pricing',
  });

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [joined, setJoined] = useState(false);

  const handleWaitlist = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setEmailError('Enter a valid email address');
      return;
    }
    setEmailError('');
    setJoined(true);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
            Pricing
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-5xl">
            Simple plans built around clear audits.
          </h1>
          <p className="mt-3 text-base text-[#52525B]">
            Preview your parity score free, then unlock the full report for ₹19 via Razorpay. Pro plans will launch soon.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <article className="card-hover flex flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-7">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#18181B]">Pay per audit</h2>
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
                  Available now
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5 border-b border-dashed border-[#EAE6E1] pb-3">
                <span className="font-mono text-3xl font-extrabold text-[#18181B]">₹19</span>
                <span className="text-xs font-medium text-[#52525B]">/ unlocked report</span>
              </div>
              <p className="mt-4 text-sm text-[#52525B]">
                Run a live comparison and preview your score free. Pay ₹19 via Razorpay to unlock full fixes &amp; assets.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#18181B]">
                {FREE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onRunAuditClick}
              className="mt-8 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] hover:bg-[#D96B22]"
            >
              Run free audit
              <ArrowRight className="h-4 w-4" />
            </button>
          </article>

          <article className="card-hover flex flex-col justify-between rounded-2xl border-2 border-[#EE8137] bg-white p-7">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#18181B]">Pro</h2>
                <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                  Coming soon
                </span>
              </div>
              {/* Prices stay blank until decided */}
              <div className="mt-4 h-9 border-b border-dashed border-[#EAE6E1]" aria-label="Pricing to be announced" />
              <p className="mt-4 text-sm text-[#52525B]">
                Multi-competitor analysis, AI bot checks, and monthly gap monitoring.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#18181B]">
                {PRO_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EE8137]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#pro-waitlist"
              className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-5 text-sm font-semibold text-[#18181B] hover:border-[#EE8137] hover:bg-[#FFF3EB]"
            >
              Join Pro waitlist
            </a>
          </article>
        </div>

        {/* Comparison matrix */}
        <div className="mx-auto mt-14 max-w-4xl">
          <h2 className="text-xl font-bold text-[#18181B]">Plan comparison</h2>
          <div className="mt-4 hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                  <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Capability
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Free
                  </th>
                  <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#D96B22]">
                    Pro (Coming soon)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6E1]">
                {MATRIX_ROWS.map((r) => (
                  <tr key={r.feature}>
                    <td className="px-6 py-3.5 text-sm font-medium text-[#18181B]">{r.feature}</td>
                    <td className="px-6 py-3.5 text-sm text-[#52525B]">{r.free}</td>
                    <td className="px-6 py-3.5 text-sm font-medium text-[#18181B]">{r.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-3 md:hidden">
            {MATRIX_ROWS.map((r) => (
              <div key={r.feature} className="rounded-xl border border-[#EAE6E1] bg-white p-4 text-xs">
                <p className="font-bold text-[#18181B]">{r.feature}</p>
                <div className="mt-2 flex justify-between text-[#52525B]">
                  <span>Free: {r.free}</span>
                  <span className="font-semibold text-[#18181B]">Pro: {r.pro}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Waitlist Box */}
        <div
          id="pro-waitlist"
          className="mx-auto mt-14 max-w-3xl rounded-3xl border border-[#EE8137]/25 bg-[#FFF3EB] p-7 sm:p-10"
        >
          <h2 className="text-2xl font-bold text-[#18181B]">Get notified when Pro launches</h2>
          <p className="mt-2 text-sm text-[#52525B]">
            Leave your email to get early access to multi-competitor audits and monthly tracking.
          </p>

          {joined ? (
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-4 py-3 text-sm font-semibold text-[#047857]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              You are on the Pro waitlist ({email}). We will email you when early access opens.
            </div>
          ) : (
            <form onSubmit={handleWaitlist} noValidate className="mt-5">
              <div className="flex items-center justify-between gap-2 pb-1.5">
                <label htmlFor="waitlist-email" className="text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                  Work email
                </label>
                {emailError && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-[#B45309]">
                    <AlertCircle className="h-3 w-3" />
                    {emailError}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#52525B]" />
                  <input
                    id="waitlist-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-xl border border-[#EAE6E1] bg-white pl-9 pr-3 text-sm text-[#18181B] focus:border-[#EE8137] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] hover:bg-[#D96B22]"
                >
                  Notify me
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

