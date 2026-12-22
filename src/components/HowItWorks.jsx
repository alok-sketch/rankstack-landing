import { Link2, GitCompareArrows, Wrench } from 'lucide-react';
import { Reveal } from './Reveal';

const STEPS = [
  {
    number: '01',
    icon: Link2,
    title: 'Add URLs',
    sentence: 'Paste your page address alongside a competitor page that already ranks well.',
  },
  {
    number: '02',
    icon: GitCompareArrows,
    title: 'Compare pages',
    sentence: 'RankStack inspects structure, metadata, schema, and answer clarity side by side.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Fix gaps',
    sentence: 'Follow a ranked list of missing signals so you ship the highest-impact updates first.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
              How it works
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
              How does RankStack compare your pages?
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12 sm:mt-14">
          {/* Thin orange connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-[44px] hidden h-[2px] bg-gradient-to-r from-[#EE8137]/30 via-[#EE8137] to-[#EE8137]/30 md:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={idx * 80}>
                  <div className="card-hover relative flex h-full flex-col rounded-2xl border border-[#EAE6E1] bg-white p-6">
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#EE8137]/30 bg-[#FFF3EB] text-[#EE8137]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#D96B22]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold tracking-[-0.015em] text-[#18181B]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{step.sentence}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

