import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const RouterContext = createContext({
  path: '/',
  search: '',
  navigate: () => {},
});

function normalizePath(rawPath) {
  if (!rawPath) return '/';
  const [noHash] = rawPath.split('#');
  const [pathname] = noHash.split('?');
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function RouterProvider({ children, initialPath = '/', initialSearch = '' }) {
  const [path, setPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : normalizePath(initialPath)
  );
  const [search, setSearch] = useState(() =>
    typeof window !== 'undefined' ? window.location.search || '' : initialSearch
  );

  const scrollToHashOrTop = useCallback((hash) => {
    if (typeof window === 'undefined') return;
    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      setSearch(window.location.search || '');
      const hash = window.location.hash ? window.location.hash.slice(1) : '';
      scrollToHashOrTop(hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToHashOrTop]);

  const navigate = useCallback(
    (to) => {
      const [noHash, hash = ''] = to.split('#');
      const [rawPathname, rawSearch = ''] = noHash.split('?');
      const targetPath = normalizePath(rawPathname || '/');
      const targetSearch = rawSearch ? `?${rawSearch}` : '';
      const fullUrl = `${targetPath}${targetSearch}${hash ? `#${hash}` : ''}`;

      if (
        typeof window !== 'undefined' &&
        window.location.pathname + window.location.search + window.location.hash !== fullUrl
      ) {
        window.history.pushState({}, '', fullUrl);
      }
      setPath(targetPath);
      setSearch(targetSearch);
      scrollToHashOrTop(hash);
    },
    [scrollToHashOrTop]
  );

  return (
    <RouterContext.Provider value={{ path, search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, className = '', onClick, children, ...props }) {
  const { navigate } = useRouter();

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}
