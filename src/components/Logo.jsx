export function Logo({ className = '', size = 'md' }) {
  const heightClass = size === 'lg' ? 'h-11 sm:h-12' : 'h-10 sm:h-11';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/brand-logo.png"
        alt="RankStack — SEO & GEO Engine"
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}

export function BrandIcon({ className = 'h-5 w-5' }) {
  return (
    <img
      src="/brand-icon.png"
      alt=""
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
  );
}
