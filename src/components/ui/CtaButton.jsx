import { NavLink } from './NavLink.jsx';
import './CtaButton.css';

export function CtaButton({
  label = '',
  to = '/',
  onNavigate,
  variant = 'primary',
}) {
  const className =
    variant === 'ghost'
      ? 'cta-button cta-button--ghost'
      : 'cta-button cta-button--primary';

  return (
    <NavLink to={to} onNavigate={onNavigate} className={className}>
      {label}
    </NavLink>
  );
}
