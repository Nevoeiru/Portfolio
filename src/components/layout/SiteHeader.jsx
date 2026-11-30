import { NAV_ITEMS, SITE_BRAND } from '@data';
import { MenuIcon, SearchIcon } from '@icons';
import { NavLink } from '@components/ui';
import './SiteHeader.css';

export function SiteHeader({
  currentPath = '/',
  isScrolled = false,
  onNavigate,
  onOpenSearch,
  onOpenMenu,
}) {
  const headerClass = isScrolled
    ? 'site-header site-header--scrolled'
    : 'site-header';

  return (
    <div className={headerClass}>
      <div className="site-header__inner">
        <div className="site-header__left">
          <button
            type="button"
            className="site-header__menu-btn"
            onClick={onOpenMenu}
            aria-label="Abrir menu de navegação"
            title="Abrir menu de navegação"
          >
            <MenuIcon size={22} />
          </button>

          <NavLink
            to="/"
            onNavigate={onNavigate}
            className="site-header__brand"
          >
            {SITE_BRAND}
          </NavLink>
        </div>

        <div className="site-header__right">
          <nav className="site-header__nav" aria-label="Navegação principal">
            <ul className="site-header__nav-list">
              {(NAV_ITEMS ?? []).map((item) => {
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

          <button
            type="button"
            className="site-header__search-btn"
            onClick={onOpenSearch}
            aria-label="Abrir barra de pesquisa"
            title="Pesquisar o site"
          >
            <SearchIcon size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
