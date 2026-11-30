import { CATEGORY_LINKS } from '@data';
import { CtaButton } from './CtaButton.jsx';
import './CategoryButtonRow.css';

export function CategoryButtonRow({ items = CATEGORY_LINKS, onNavigate }) {
  const links = items ?? [];

  if (links.length === 0) {
    return null;
  }

  return (
    <div className="category-button-row">
      {links.map((item) => (
        <CtaButton
          key={item.id}
          label={item.label}
          to={item.to}
          onNavigate={onNavigate}
          fullWidth
        />
      ))}
    </div>
  );
}
