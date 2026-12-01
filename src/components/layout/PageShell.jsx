import { BackToTopButton } from '@components/ui';
import './PageShell.css';

export function PageShell({ header = null, children, footer = null }) {
  return (
    <div className="page-shell">
      {header ? <header className="page-shell__header">{header}</header> : null}
      <main className="page-shell__main">{children}</main>
      {footer ? <footer className="page-shell__footer">{footer}</footer> : null}
      <BackToTopButton />
    </div>
  );
}
