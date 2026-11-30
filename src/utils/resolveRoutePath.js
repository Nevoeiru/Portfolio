import { NAV_ITEMS } from '@data';

export function resolveRoutePath(pathname = '/') {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }

  const normalized = decoded.length > 1 ? decoded.replace(/\/+$/, '') : '/';

  let initialFilter = 'todos';
  if (normalized === '/curtas') {
    initialFilter = 'curtas';
  } else if (normalized === '/edicao' || normalized === '/edição') {
    initialFilter = 'edicao';
  }

  const matched = NAV_ITEMS.find(
    (item) =>
      item.path === normalized || (item.aliases ?? []).includes(normalized)
  );

  return {
    route: matched ?? NAV_ITEMS[0],
    initialFilter,
  };
}
