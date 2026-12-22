import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

const FAQS = [
  {
    question: 'Is ranking guaranteed?',
    answer:
      'No. Search rankings and AI citations depend on many external signals including domain authority, backlinks, and competition. RankStack guarantees clarity—showing you concrete page-level differences so you are never guessing what to improve next.',
  },
  {
    question: 'What data is collected?',
    answer:
      'Only the public URLs you enter and the publicly accessible HTML, metadata, headings, robots.txt rules, and structured data on those pages. We never require analytics logins or private site credentials.',
  },
  {
    question: 'Which sites work?',
    answer:
      'Any publicly accessible web page works—SaaS landing pages, marketing sites, product pages, documentation, and blog posts. Pages behind logins or paywalls cannot be fetched.',
  },
  {
    question: 'How long do results take?',
    answer:
      'Usually under 30 seconds. RankStack fetches your page and competitor pages in parallel, compares structural, schema, and AI bot signals, and assembles your prioritised fix list right in your browser.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">FAQ</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-4xl">
              What questions do site owners ask before auditing?
            </h2>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-10 divide-y divide-[#EAE6E1] overflow-hidden rounded-2xl border border-[#EAE6E1] bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FAF9F6]/70"
                  >
                    <span className="text-base font-semibold text-[#18181B]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#52525B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#EE8137]' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#52525B]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

