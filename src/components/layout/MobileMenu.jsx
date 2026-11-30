import { useEffect } from 'react';
import { NAV_ITEMS, SITE_BRAND } from '@data';
import { CloseIcon } from '@icons';
import { NavLink } from '@components/ui';
import './MobileMenu.css';

export function MobileMenu({
  isOpen = false,
  currentPath = '/',
  onClose,
  onNavigate,
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSelectRoute = (path) => {
    onNavigate?.(path);
    onClose?.();
  };

  return (
    <div
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
    >
      <div className="mobile-menu__backdrop" onClick={onClose} />

      <aside className="mobile-menu__drawer">
        <div className="mobile-menu__header">
          <span className="mobile-menu__brand">{SITE_BRAND}</span>
          <button
            type="button"
            className="mobile-menu__close-btn"
            onClick={onClose}
            aria-label="Fechar menu de navegação"
            title="Fechar menu"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Links do menu móvel">
          <ul className="mobile-menu__list">
            {(NAV_ITEMS ?? []).map((item) => {
              const isActive = currentPath === item.path;
              const linkClass = isActive
                ? 'mobile-menu__link mobile-menu__link--active'
                : 'mobile-menu__link';

              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onNavigate={handleSelectRoute}
                    className={linkClass}
                    ariaCurrent={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
