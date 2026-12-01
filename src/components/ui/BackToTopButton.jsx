import { ArrowUpIcon } from '@icons';
import { useScrolled } from '@hooks';
import './BackToTopButton.css';

export function BackToTopButton() {
  const isVisible = useScrolled(360);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      className={
        isVisible ? 'back-to-top back-to-top--visible' : 'back-to-top'
      }
      onClick={handleScrollTop}
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
    >
      <ArrowUpIcon size={18} />
    </button>
  );
}
