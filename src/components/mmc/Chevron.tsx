// Reusable chevron mark — echoes the three-band logo silhouette.
export function ChevronMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 68" className={className} aria-hidden>
      <polygon points="30,0 60,17 60,20 30,3 0,20 0,17" fill="var(--navy)" />
      <polygon points="30,24 60,41 60,44 30,27 0,44 0,41" fill="var(--orange)" />
      <polygon points="30,48 60,65 60,68 30,51 0,68 0,65" fill="var(--navy)" />
    </svg>
  );
}

export function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 12" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="2,2 12,10 22,2" />
    </svg>
  );
}
