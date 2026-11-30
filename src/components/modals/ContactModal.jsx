import { useEffect } from 'react';
import { CONTACT_INFO } from '@data';
import { CloseIcon } from '@icons';
import { ContactBlock } from '@components/ui';
import './ContactModal.css';

export function ContactModal({ isOpen = false, onClose }) {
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

  return (
    <div
      className="contact-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Contatos de Igor A. Silva"
    >
      <div className="contact-modal__backdrop" onClick={onClose} />

      <div className="contact-modal__panel">
        <div className="contact-modal__header">
          <span className="script-slugline">CONTATO // CURITIBA, PR</span>
          <button
            type="button"
            className="contact-modal__close-btn"
            onClick={onClose}
            aria-label="Fechar janela de contato"
            title="Fechar (Esc)"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="contact-modal__body">
          <ContactBlock contact={CONTACT_INFO} />
        </div>
      </div>
    </div>
  );
}
