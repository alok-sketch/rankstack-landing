import { ChevronRight } from 'lucide-react';
import { Link } from '../lib/router';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#52525B]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#EAE6E1]" />}
            {isLast || !item.to ? (
              <span className="font-semibold text-[#18181B]">{item.label}</span>
            ) : (
              <Link to={item.to} className="transition-colors hover:text-[#18181B]">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

