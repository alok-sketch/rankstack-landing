import { Logo } from './Logo';
import { Link } from '../lib/router';

export function Footer() {
  return (
    <footer className="border-t border-[#EAE6E1] bg-[#FAF9F6] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <Link to="/" aria-label="RankStack home">
              <Logo size="lg" />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#52525B]">
              Compare your page against competitors, see where you fall behind in SEO and AI search, and fix what matters first.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Product
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#52525B]">
                <li>
                  <Link to="/app" className="font-semibold text-[#18181B] transition-colors hover:text-[#D96B22]">
                    Live Audit Engine
                  </Link>
                </li>
                <li>
                  <Link to="/sample-report" className="transition-colors hover:text-[#18181B]">
                    Sample report
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="transition-colors hover:text-[#18181B]">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Guides
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#52525B]">
                <li>
                  <Link to="/seo-geo" className="transition-colors hover:text-[#18181B]">
                    SEO &amp; GEO guide
                  </Link>
                </li>
                <li>
                  <Link to="/visibility-guide" className="transition-colors hover:text-[#18181B]">
                    Be visible online
                  </Link>
                </li>
                <li>
                  <Link to="/seo-checklist" className="transition-colors hover:text-[#18181B]">
                    SEO &amp; GEO checklist
                  </Link>
                </li>
                <li>
                  <Link to="/ai-crawlers" className="transition-colors hover:text-[#18181B]">
                    AI crawlers guide
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Company
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#52525B]">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#18181B]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#18181B]">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/#faq" className="transition-colors hover:text-[#18181B]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Legal
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#52525B]">
                <li>
                  <Link to="/privacy" className="transition-colors hover:text-[#18181B]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="transition-colors hover:text-[#18181B]">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#EAE6E1] pt-6 text-xs text-[#52525B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} RankStack · A Screaming Pancakes Product.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-[#18181B]">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#18181B]">
              Terms
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#18181B]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
