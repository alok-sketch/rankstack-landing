import { usePageMeta } from '../lib/usePageMeta';
import { Link } from '../lib/router';

export function TermsPage() {
  usePageMeta({
    title: 'Terms of Service — RankStack',
    description:
      'Terms governing your use of the RankStack SEO and GEO page comparison site and diagnostic reports.',
    path: '/terms',
  });

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-[#52525B]">Last updated: December 22, 2026</p>

        <div className="mt-8 space-y-6 rounded-2xl border border-[#EAE6E1] bg-white p-6 text-sm leading-relaxed text-[#52525B] sm:p-8">
          <div>
            <h2 className="text-base font-bold text-[#18181B]">1. Purpose of the service</h2>
            <p className="mt-2">
              RankStack (a Screaming Pancakes product) provides side-by-side SEO and GEO page comparison insights for informational and diagnostic purposes.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#18181B]">2. No guarantee of search or AI rankings</h2>
            <p className="mt-2">
              Search engine rankings and AI-generated answer citations depend on third-party algorithms, domain authority, competition, and external signals beyond our control. Using RankStack does not guarantee any specific search position or AI citation outcome.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#18181B]">3. Acceptable use</h2>
            <p className="mt-2">
              You agree to submit only publicly accessible URLs for lawful competitive benchmarking and never attempt to overload, scrape excessively, or bypass rate limits or security controls.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#18181B]">4. Questions</h2>
            <p className="mt-2">
              If you have questions about these terms, reach out via our{' '}
              <Link to="/contact" className="font-semibold text-[#D96B22] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

