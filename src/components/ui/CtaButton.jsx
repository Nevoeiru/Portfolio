import { NavLink } from './NavLink.jsx';
import './CtaButton.css';

export function CtaButton({
  label = '',
  to = '/',
  onNavigate,
  fullWidth = false,
}) {
  const className = fullWidth
    ? 'cta-button cta-button--full'
    : 'cta-button';

  return (
    <NavLink to={to} onNavigate={onNavigate} className={className}>
      {label}
    </NavLink>
  );
}
