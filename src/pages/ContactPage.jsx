import { useState } from 'react';
import { Mail, MessageSquare, Copy, Check, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

const CONTACT_EMAIL = 'io.alokv@gmail.com';

export function ContactPage() {
  usePageMeta({
    title: 'Contact — RankStack SEO & GEO Engine',
    description:
      'Contact RankStack directly at io.alokv@gmail.com for Pro early access, product feedback, or SEO and GEO support.',
    path: '/contact',
  });

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Contact' },
          ]}
        />

        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D96B22]">
            Contact
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
            Get in touch directly.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#52525B]">
            Have questions about SEO &amp; GEO audits, want early access to Pro features, or spotted something to improve? Email us directly—no contact forms or ticket queues.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Primary Direct Email Card */}
          <div className="rounded-2xl border-2 border-[#EE8137] bg-white p-6 sm:p-7 md:col-span-7">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
              <Mail className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
              Direct Email
            </p>
            <h2 className="mt-1 font-mono text-xl font-bold text-[#18181B] sm:text-2xl">
              {CONTACT_EMAIL}
            </h2>
            <p className="mt-2 text-sm text-[#52525B]">
              We typically reply within one business day for support, Pro waitlist requests, and partnerships.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=RankStack%20Inquiry`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
              >
                <span>Open email client</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#EAE6E1] bg-[#FAF9F6] px-4 text-sm font-semibold text-[#18181B] transition-colors hover:border-[#EE8137]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#047857]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Product Team Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#EAE6E1] bg-white p-6 sm:p-7 md:col-span-5">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#EE8137]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#52525B]">
                Product Team
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#18181B]">Screaming Pancakes</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Building RankStack — SEO &amp; GEO Engine. Include the URLs you are comparing if you are asking about a specific audit result.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
