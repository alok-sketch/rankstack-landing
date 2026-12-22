import { SearchX, MessageSquareWarning, Compass } from 'lucide-react';
import { Reveal } from './Reveal';

const FRUSTRATIONS = [
  {
    icon: SearchX,
    title: 'Not knowing why others rank higher',
    body: 'Competitors outrank you and show up in AI summaries, yet their pages look similar on the surface.',
  },
  {
    icon: MessageSquareWarning,
    title: 'Too much generic advice',
    body: 'Most SEO tools hand you a 60-item checklist that ignores what is actually winning for your topic.',
  },
  {
    icon: Compass,
    title: 'No clear starting point',
    body: 'Without a direct side-by-side comparison, every edit feels like guesswork instead of a focused fix.',
  },
];

export function ProblemSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
              The problem
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
              Why do competitors rank higher while your page falls behind?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B]">
              You should not need a full-time analyst to see what is holding a page back.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FRUSTRATIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 70}>
                <article className="card-hover flex h-full flex-col rounded-2xl border border-[#EAE6E1] bg-white p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-[-0.015em] text-[#18181B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

