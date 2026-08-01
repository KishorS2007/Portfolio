export default function SchoolIcon({ size = 20, className = '', strokeWidth = 2, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M22 9 12 4 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9Z"/><path d="M10 22V12h4v10"/><path d="M6 10h.01"/><path d="M18 10h.01"/><path d="M6 14h.01"/><path d="M18 14h.01"/><path d="M6 18h.01"/><path d="M18 18h.01"/>
    </svg>
  );
}