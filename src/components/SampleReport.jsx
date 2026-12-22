import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { Reveal } from './Reveal';

const SAMPLE_ROWS = [
  {
    check: 'Title tag keyword alignment',
    yours: 'Matches primary query (54 chars)',
    competitors: 'Matches primary query (58 chars)',
    priority: 'Passed',
    status: 'pass',
  },
  {
    check: 'FAQPage JSON-LD schema',
    yours: 'Not detected',
    competitors: 'Present (6 Q&As)',
    priority: 'High',
    status: 'gap',
  },
  {
    check: 'Direct answer summary block',
    yours: 'Buried in paragraph 4',
    competitors: 'Clear summary under H1',
    priority: 'High',
    status: 'gap',
  },
  {
    check: 'Canonical & indexability',
    yours: 'Self-referencing canonical',
    competitors: 'Self-referencing canonical',
    priority: 'Passed',
    status: 'pass',
  },
  {
    check: 'Comparison table / pricing clarity',
    yours: 'Missing feature table',
    competitors: 'Structured HTML table',
    priority: 'Medium',
    status: 'gap',
  },
  {
    check: 'Heading hierarchy (H1–H3)',
    yours: '1 H1, 5 H2s (clean order)',
    competitors: '1 H1, 7 H2s',
    priority: 'Passed',
    status: 'pass',
  },
];

function StatusBadge({ status, label }) {
  if (status === 'pass') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#047857]">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-2.5 py-1 text-xs font-semibold text-[#B45309]">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      {label}
    </span>
  );
}

export function SampleReport() {
  return (
    <section id="sample-report" className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
                  Sample report
                </p>
                <span className="rounded-full border border-[#EE8137]/25 bg-[#FFF3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
                  Sample data
                </span>
              </div>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
                What does a side-by-side gap report look like?
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
              See what already passes and where competitors outpace you—ranked so you know exactly what to edit first.
            </p>
          </div>
        </Reveal>

        {/* Desktop Table */}
        <Reveal delay={80}>
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white shadow-sm md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAE6E1] bg-[#FAF9F6]">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Check
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Your page
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Competitors
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                    Priority
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6E1]">
                {SAMPLE_ROWS.map((row) => (
                  <tr key={row.check} className="transition-colors hover:bg-[#FAF9F6]/60">
                    <td className="px-6 py-4 text-sm font-semibold text-[#18181B]">
                      {row.check}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#52525B]">{row.yours}</td>
                    <td className="px-6 py-4 text-sm text-[#18181B]">{row.competitors}</td>
                    <td className="px-6 py-4 text-right">
                      <StatusBadge status={row.status} label={row.priority} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile Cards */}
        <div className="mt-8 space-y-3 md:hidden">
          {SAMPLE_ROWS.map((row) => (
            <div
              key={row.check}
              className="rounded-2xl border border-[#EAE6E1] bg-white p-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold text-[#18181B]">{row.check}</h3>
                <StatusBadge status={row.status} label={row.priority} />
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] p-3 text-xs">
                <div>
                  <span className="font-semibold uppercase tracking-wider text-[#52525B]">
                    Your page:{' '}
                  </span>
                  <span className="text-[#18181B]">{row.yours}</span>
                </div>
                <div>
                  <span className="font-semibold uppercase tracking-wider text-[#52525B]">
                    Competitors:{' '}
                  </span>
                  <span className="text-[#18181B]">{row.competitors}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

