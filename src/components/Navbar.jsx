import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { Link, useRouter } from '../lib/router';

const NAV_LINKS = [
  { label: 'How it works', to: '/#how-it-works', match: '/#how-it-works' },
  { label: 'Sample report', to: '/sample-report', match: '/sample-report' },
  { label: 'SEO & GEO', to: '/seo-geo', match: '/seo-geo' },
  { label: 'Pricing', to: '/pricing', match: '/pricing' },
  { label: 'About', to: '/about', match: '/about' },
];

export function Navbar({ onRunAuditClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCta = () => {
    setMobileOpen(false);
    if (onRunAuditClick) onRunAuditClick();
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#EAE6E1] bg-[#FAF9F6]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAF9F6]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="focus:outline-none"
          aria-label="RankStack home"
          onClick={handleLinkClick}
        >
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = path === link.match;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-[#18181B]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[#EE8137] px-4 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
          >
            Run free audit
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#EAE6E1] bg-white text-[#18181B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EAE6E1] bg-[#FAF9F6] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = path === link.match;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={handleLinkClick}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#FFF3EB] ${
                    isActive ? 'bg-[#FFF3EB] font-semibold text-[#18181B]' : 'text-[#18181B]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-[#18181B] transition-colors hover:bg-[#FFF3EB]"
            >
              Contact
            </Link>
          </nav>
          <button
            type="button"
            onClick={handleCta}
            className="mt-3 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#EE8137] px-4 text-sm font-semibold text-[#18181B] transition-colors hover:bg-[#D96B22]"
          >
            Run free audit
          </button>
        </div>
      )}
    </header>
  );
}
