export default function UserCodeIcon({ size = 20, className = '', strokeWidth = 2, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M10 18H5a3 3 0 0 1-3-3v-1"/><path d="M14 18h5a3 3 0 0 0 3-3v-1"/><circle cx="12" cy="8" r="4"/><path d="m16 22 2-2-2-2"/><path d="m8 22-2-2 2-2"/>
    </svg>
  );
}