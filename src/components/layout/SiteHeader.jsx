import { NAV_ITEMS, SITE_BRAND, SITE_SUBBRAND } from '@data';
import { MailIcon, MenuIcon, SearchIcon } from '@icons';
import { NavLink } from '@components/ui';
import './SiteHeader.css';

const DESKTOP_NAV_ITEMS = (NAV_ITEMS ?? []).filter(
  (item) => item.id !== 'home'
);

export function SiteHeader({
  currentPath = '/',
  isScrolled = false,
  onNavigate,
  onOpenSearch,
  onOpenMenu,
  onOpenContact,
}) {
  const headerClass = isScrolled
    ? 'site-header site-header--scrolled'
    : 'site-header';

  return (
    <div className={headerClass}>
      <div className="portfolio-container site-header__inner">
        <div className="site-header__left">
          <button
            type="button"
            className="site-header__menu-btn"
            onClick={onOpenMenu}
            aria-label="Abrir menu de navegação"
            title="Abrir menu de navegação"
          >
            <MenuIcon size={20} />
          </button>

          <NavLink
            to="/"
            onNavigate={onNavigate}
            className="site-header__brand"
          >
            <span className="site-header__brand-name">{SITE_BRAND}</span>
            <span className="site-header__brand-tag">{SITE_SUBBRAND}</span>
          </NavLink>
        </div>

        <nav className="site-header__nav" aria-label="Navegação principal">
          <ul className="site-header__nav-list">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              const linkClass = isActive
                ? 'site-header__nav-link site-header__nav-link--active'
                : 'site-header__nav-link';

              return (
                <li key={item.id} className="site-header__nav-item">
                  <NavLink
                    to={item.path}
                    onNavigate={onNavigate}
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

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__search-btn"
            onClick={onOpenSearch}
            aria-label="Pesquisar no portfólio"
            title="Pesquisar (Ctrl+K)"
          >
            <SearchIcon size={18} />
          </button>

          <button
            type="button"
            className="site-header__contact-btn"
            onClick={onOpenContact}
          >
            <MailIcon size={15} />
            <span>Contato</span>
          </button>
        </div>
      </div>
    </div>
  );
}
