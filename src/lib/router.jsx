import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const RouterContext = createContext({
  path: '/',
  navigate: () => {},
});

function normalizePath(rawPath) {
  if (!rawPath) return '/';
  const [pathname] = rawPath.split('#');
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  const scrollToHashOrTop = useCallback((hash) => {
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
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      const hash = window.location.hash ? window.location.hash.slice(1) : '';
      scrollToHashOrTop(hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToHashOrTop]);

  const navigate = useCallback(
    (to) => {
      const [rawPathname, hash = ''] = to.split('#');
      const targetPath = normalizePath(rawPathname || '/');
      const fullUrl = hash ? `${targetPath}#${hash}` : targetPath;

      if (window.location.pathname + window.location.hash !== fullUrl) {
        window.history.pushState({}, '', fullUrl);
      }
      setPath(targetPath);
      scrollToHashOrTop(hash);
    },
    [scrollToHashOrTop]
  );

  return (
    <RouterContext.Provider value={{ path, navigate }}>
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

