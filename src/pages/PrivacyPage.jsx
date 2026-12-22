import { usePageMeta } from '../lib/usePageMeta';
import { Link } from '../lib/router';

export function PrivacyPage() {
  usePageMeta({
    title: 'Privacy Policy — RankStack',
    description:
      'How RankStack handles public URLs submitted for audits, contact inquiries, and waitlist emails.',
    path: '/privacy',
  });

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#52525B]">Last updated: December 22, 2026</p>

        <div className="mt-8 space-y-6 rounded-2xl border border-[#EAE6E1] bg-white p-6 text-sm leading-relaxed text-[#52525B] sm:p-8">
          <div>
            <h2 className="text-base font-bold text-[#18181B]">1. Information we inspect during audits</h2>
            <p className="mt-2">
              When you submit your URL and a competitor URL, RankStack inspects only publicly accessible web pages—including HTML structure, headings, metadata, and JSON-LD structured data. We never request private site credentials, Google Analytics tokens, or Search Console access to run a comparison.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#18181B]">2. Information you voluntarily provide</h2>
            <p className="mt-2">
              If you join the Pro waitlist or submit our contact form, we collect your name, email address, and message solely to respond to your inquiry or notify you when Pro features launch. We never sell or rent email addresses to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#18181B]">3. Cookies &amp; analytics</h2>
            <p className="mt-2">
              We use lightweight, privacy-respecting site measurement to understand which guides and tools are most helpful. We do not run invasive cross-site advertising trackers.
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#18181B]">4. Data retention &amp; deletion</h2>
            <p className="mt-2">
              You may request deletion of any contact or waitlist details at any time by reaching out via our{' '}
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

