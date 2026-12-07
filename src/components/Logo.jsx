'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Tangerine tile with a play triangle and a small star (same drawing as public/brand/stellotv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#ff8a3d" />
      <path d="M24 17l23 15-23 15z" fill="#12161d" />
      <path d="M49 8l2.2 5.8L57 16l-5.8 2.2L49 24l-2.2-5.8L41 16l5.8-2.2z" fill="#8cc8ff" />
    </svg>
  );
}

/** StelloTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="StelloTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Stello</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
