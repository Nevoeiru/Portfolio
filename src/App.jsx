import { useCallback, useEffect, useState } from 'react';
import {
  ANIMACAO_PROJECTS,
  AUDIOVISUAL_PROJECTS,
  ILUSTRACAO_ALL_ITEMS,
  MODELAGEM_PROJECTS,
} from '@data';
import {
  MobileMenu,
  PageShell,
  SiteFooter,
  SiteHeader,
  SiteSearchModal,
} from '@components/layout';
import {
  ArtworkLightbox,
  ContactModal,
  ModelViewerModal,
  VideoModal,
} from '@components/modals';
import {
  AnimacaoPage,
  AudiovisualPage,
  HomePage,
  IlustracaoPage,
  ModelagemPage,
  SobrePage,
} from '@pages';
import { usePathname, useScrolled } from '@hooks';

export function App() {
  const { pathname, activeRoute, initialFilter, navigate } = usePathname();
  const isScrolled = useScrolled(8);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeArtworkIndex, setActiveArtworkIndex] = useState(null);
  const [activeModel, setActiveModel] = useState(null);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  const handleOpenVideo = useCallback((project, categoryLabel = '') => {
    if (project) {
      setActiveVideo({ project, categoryLabel });
    }
  }, []);

  const handleOpenSelectedWork = useCallback(
    (work) => {
      if (!work) {
        return;
      }

      if (work.kind === 'audiovisual') {
        const found = AUDIOVISUAL_PROJECTS.find(
          (item) => item.id === work.targetId
        );
        handleOpenVideo(found, 'AUDIOVISUAL');
      } else if (work.kind === 'animacao') {
        const found = ANIMACAO_PROJECTS.find(
          (item) => item.id === work.targetId
        );
        handleOpenVideo(found, 'ANIMAÇÃO');
      } else if (work.kind === 'ilustracao') {
        setActiveArtworkIndex(work.artworkIndex ?? 1);
      } else if (work.kind === 'modelagem') {
        const found = MODELAGEM_PROJECTS.find(
          (item) => item.id === work.targetId
        );
        if (found) {
          setActiveModel(found);
        }
      }
    },
    [handleOpenVideo]
  );

  const renderActivePage = () => {
    switch (activeRoute?.id) {
      case 'audiovisual':
        return (
          <AudiovisualPage
            key={initialFilter}
            initialFilter={initialFilter}
            onNavigate={navigate}
            onSelectVideo={handleOpenVideo}
          />
        );
      case 'ilustracao':
        return (
          <IlustracaoPage
            onNavigate={navigate}
            onSelectArtwork={setActiveArtworkIndex}
          />
        );
      case 'animacao':
        return (
          <AnimacaoPage
            onNavigate={navigate}
            onSelectVideo={handleOpenVideo}
          />
        );
      case 'modelagem-3d':
        return (
          <ModelagemPage
            onNavigate={navigate}
            onSelectModel={setActiveModel}
          />
        );
      case 'sobre':
        return <SobrePage onNavigate={navigate} />;
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onOpenContact={() => setIsContactOpen(true)}
            onOpenWork={handleOpenSelectedWork}
          />
        );
    }
  };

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
            onOpenContact={() => setIsContactOpen(true)}
          />
        }
        footer={<SiteFooter onNavigate={navigate} />}
      >
        {renderActivePage()}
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

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <VideoModal
        project={activeVideo?.project ?? null}
        categoryLabel={activeVideo?.categoryLabel ?? ''}
        onClose={() => setActiveVideo(null)}
      />

      <ArtworkLightbox
        items={ILUSTRACAO_ALL_ITEMS}
        activeIndex={activeArtworkIndex}
        onChangeIndex={setActiveArtworkIndex}
        onClose={() => setActiveArtworkIndex(null)}
      />

      <ModelViewerModal
        key={activeModel?.id ?? 'closed'}
        project={activeModel}
        onClose={() => setActiveModel(null)}
      />
    </>
  );
}
