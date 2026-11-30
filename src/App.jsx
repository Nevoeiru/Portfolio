import { useState } from 'react';
import {
  MobileMenu,
  PageShell,
  SiteHeader,
  SiteSearchModal,
} from '@components/layout';
import {
  AnimacaoPage,
  CurtasPage,
  EdicaoPage,
  HomePage,
  IlustracaoPage,
  ModelagemPage,
  SobrePage,
} from '@pages';
import { usePathname, useScrolled } from '@hooks';

const PAGE_COMPONENTS = {
  home: HomePage,
  sobre: SobrePage,
  curtas: CurtasPage,
  edicao: EdicaoPage,
  ilustracao: IlustracaoPage,
  animacao: AnimacaoPage,
  'modelagem-3d': ModelagemPage,
};

export function App() {
  const { pathname, activeRoute, navigate } = usePathname();
  const isScrolled = useScrolled(8);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const ActivePage = PAGE_COMPONENTS[activeRoute?.id] ?? HomePage;

  return (
    <>
      <PageShell
        header={
          <SiteHeader
            currentPath={pathname}
            isScrolled={isScrolled}
            onNavigate={navigate}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenMenu={() => setIsMenuOpen(true)}
          />
        }
      >
        <ActivePage onNavigate={navigate} />
      </PageShell>

      <MobileMenu
        isOpen={isMenuOpen}
        currentPath={pathname}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={navigate}
      />

      <SiteSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigate}
      />
    </>
  );
}
