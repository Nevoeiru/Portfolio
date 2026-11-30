import { useCallback, useEffect, useState } from 'react';
import { resolveRoutePath } from '@utils';

export function usePathname() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const { route: activeRoute, initialFilter } = resolveRoutePath(pathname);

  useEffect(() => {
    document.title = activeRoute.pageTitle;
  }, [activeRoute.pageTitle]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = useCallback((to = '/') => {
    const { route: targetRoute } = resolveRoutePath(to);
    if (window.location.pathname !== targetRoute.path) {
      window.history.pushState(null, '', targetRoute.path);
    }
    setPathname(to);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return {
    pathname: activeRoute.path,
    activeRoute,
    initialFilter,
    navigate,
  };
}
