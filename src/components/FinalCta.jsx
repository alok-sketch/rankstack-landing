import { AuditForm } from './AuditForm';
import { Reveal } from './Reveal';

export function FinalCta({ onAuditComplete }) {
  return (
    <section id="final-cta" className="border-t border-[#EAE6E1] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#EE8137]/25 bg-[#FFF3EB] px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F5A66B]/25 blur-3xl"
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
                See your first gaps
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-[#52525B]">
                Drop in your page and a top competitor to surface what to fix first for search and AI answers.
              </p>

              <div className="mt-8 text-left">
                <AuditForm
                  idPrefix="bottom"
                  variant="panel"
                  onAuditComplete={onAuditComplete}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

