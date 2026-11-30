import { useEffect, useRef, useState } from 'react';
import { CloseIcon, SearchIcon } from '@icons';
import { searchPortfolio } from '@utils';
import './SiteSearchModal.css';

export function SiteSearchModal({ isOpen = false, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const trimmedQuery = query.trim();
  const results = searchPortfolio(trimmedQuery);

  const handleClose = () => {
    setQuery('');
    onClose?.();
  };

  const handleSelectResult = (path) => {
    setQuery('');
    onNavigate?.(path);
    onClose?.();
  };

  return (
    <div
      className="site-search-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar o site"
    >
      <div className="site-search-modal__backdrop" onClick={handleClose} />

      <div className="site-search-modal__panel">
        <div className="site-search-modal__bar">
          <SearchIcon size={18} className="site-search-modal__icon" />
          <input
            ref={inputRef}
            type="search"
            className="site-search-modal__input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Pesquisar o site..."
            aria-label="Pesquisar o site"
          />
          <button
            type="button"
            className="site-search-modal__close-btn"
            onClick={handleClose}
            aria-label="Fechar pesquisa"
            title="Fechar pesquisa"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {trimmedQuery ? (
          <div className="site-search-modal__results">
            {results.length > 0 ? (
              <ul className="site-search-modal__list">
                {results.map((item) => (
                  <li key={item.id} className="site-search-modal__item">
                    <button
                      type="button"
                      className="site-search-modal__result-btn"
                      onClick={() => handleSelectResult(item.path)}
                    >
                      <span className="site-search-modal__result-page">
                        {item.pageLabel}
                      </span>
                      <span className="site-search-modal__result-title">
                        {item.title}
                      </span>
                      {item.snippet ? (
                        <span className="site-search-modal__result-snippet">
                          {item.snippet}
                        </span>
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="site-search-modal__empty">
                Nenhum resultado encontrado para &ldquo;{trimmedQuery}&rdquo;.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
