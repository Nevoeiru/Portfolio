import { NAV_ITEMS } from '@data';

export function resolveRoutePath(pathname = '/') {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }

  const normalized = decoded.length > 1 ? decoded.replace(/\/+$/, '') : '/';

  const matched = NAV_ITEMS.find(
    (item) =>
      item.path === normalized || (item.aliases ?? []).includes(normalized)
  );

  return matched ?? NAV_ITEMS[0];
}
