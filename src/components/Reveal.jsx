export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <div style={delay ? { transitionDelay: `${delay}ms` } : undefined} className={className}>
      {children}
    </div>
  );
}
