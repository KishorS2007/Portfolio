export default function ConstructionIcon({ size = 20, className = '', strokeWidth = 2, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M2 22h20"/><path d="M17 2h-4"/><path d="m17 2 2 6"/><path d="m13 2-2 6"/><path d="M7 22v-8a5 5 0 0 1 10 0v8"/><path d="m11 8-4 14"/><path d="m17 8-4 14"/>
    </svg>
  );
}