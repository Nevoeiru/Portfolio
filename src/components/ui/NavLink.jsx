export function NavLink({
  to = '/',
  onNavigate,
  className = '',
  ariaCurrent,
  children,
}) {
  const handleClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (onNavigate) {
      event.preventDefault();
      onNavigate(to);
    }
  };

  return (
    <a
      href={to}
      className={className}
      aria-current={ariaCurrent}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
