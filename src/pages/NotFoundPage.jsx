import { ArrowLeft } from 'lucide-react';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page not found — RankStack',
    description: 'The requested page could not be found on RankStack.',
    path: '/404',
  });

  return (
    <section className="py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <span className="inline-flex rounded-full bg-[#FFF3EB] px-3 py-1 font-mono text-xs font-semibold text-[#D96B22]">
          404
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="mt-3 text-base text-[#52525B]">
          Head back to the home page to run a side-by-side SEO &amp; GEO audit, or browse our sample report.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#EE8137] px-5 text-sm font-semibold text-[#18181B] hover:bg-[#D96B22]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            to="/sample-report"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE6E1] bg-white px-5 text-sm font-semibold text-[#18181B] hover:border-[#EE8137]"
          >
            Sample report
          </Link>
        </div>
      </div>
    </section>
  );
}

