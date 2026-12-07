import Image from 'next/image';
import Link from 'next/link';

const poster = (n) => `/images/posters/sp-${String(n).padStart(2, '0')}.webp`;
const rowA = Array.from({ length: 19 }, (_, i) => poster(i * 2 + 1));
const rowB = Array.from({ length: 19 }, (_, i) => poster(i * 2 + 2));

function Row({ items, reverse }) {
  return (
    <div className={`posters__row${reverse ? ' posters__row--reverse' : ''}`}>
      <ul className="posters__track">
        {[...items, ...items].map((src, i) => (
          <li key={`${src}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={src} alt={i >= items.length ? '' : 'Poster of a film or series in the StelloTV on-demand library'} width={120} height={180} loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of small posters drifting in opposite directions; pauses on hover, still under reduced motion. */
export default function PosterStrip() {
  return (
    <div className="posters" role="region" aria-label="Movies and series in the on-demand library">
      <div className="posters__head">
        <p className="posters__title"><span className="posters__badge">VOD</span> 200,000+ movies and series on demand</p>
        <Link href="/channels/" className="posters__link">See how the library is sorted →</Link>
      </div>
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
