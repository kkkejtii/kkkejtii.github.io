'use client';

/**
 * Karuzela rolek dla landing page'y (/lp/*).
 * Materiały bierze z lib/content.js — tego samego źródła co strona /tresci,
 * więc rolka dodana tam pojawia się i tutaj.
 *
 * Wideo nie startują same: przy najechaniu (desktop) i po dotknięciu (mobile),
 * żeby strona nie ciągnęła kilkunastu plików naraz.
 */

import { useRef, useState, useEffect } from 'react';
import { content } from '../lib/content';

function Reel({ item, play, onActivate }) {
  const vid = useRef(null);

  useEffect(() => {
    const el = vid.current;
    if (!el) return;
    if (play) el.play?.().catch(() => {});
    else { el.pause?.(); el.currentTime = 0; }
  }, [play]);

  return (
    <figure
      onMouseEnter={onActivate ? () => onActivate(true) : undefined}
      onMouseLeave={onActivate ? () => onActivate(false) : undefined}
      onClick={onActivate ? () => onActivate(!play) : undefined}
      style={{
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        minWidth: 0,
        flex: '0 0 clamp(210px, 60vw, 300px)',
        scrollSnapAlign: 'start',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          aspectRatio: '9 / 16',
          borderRadius: 'var(--r-lg)',
          overflow: 'hidden',
          background: 'var(--charcoal)',
          position: 'relative',
        }}
      >
        <video
          ref={vid}
          src={item.media.src}
          poster={item.media.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${item.title} — ${item.brand}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {!play && (
          <span
            aria-hidden
            style={{
              position: 'absolute', bottom: 12, right: 12,
              width: 30, height: 30, borderRadius: '50%',
              background: 'rgba(17,17,17,0.5)', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="9" height="11" viewBox="0 0 10 12" fill="none">
              <path d="M0 0l10 6-10 6V0z" fill="rgba(248,247,244,0.85)" />
            </svg>
          </span>
        )}
      </div>
      <figcaption style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span className="t-subheading" style={{ fontSize: 15, color: 'var(--off-white)' }}>
          {item.title}
        </span>
        <span className="t-caption" style={{ color: 'rgba(246,243,238,0.55)' }}>
          {item.brand}
        </span>
      </figcaption>
    </figure>
  );
}

export default function ReelsCarousel({ limit = 15, moreHref = '/tresci' }) {
  const items = content.filter((c) => c.media.kind === 'video').slice(0, limit);
  const [playing, setPlaying] = useState(null);
  const track = useRef(null);

  const scrollBy = (dir) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 240), behavior: 'smooth' });
  };

  const arrow = {
    width: 40, height: 40, borderRadius: '50%',
    border: '1px solid rgba(246,243,238,0.22)',
    background: 'transparent', color: 'var(--off-white)',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 16, lineHeight: 1, flexShrink: 0,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button type="button" aria-label="Poprzednie" style={arrow} onClick={() => scrollBy(-1)}>←</button>
        <button type="button" aria-label="Następne" style={arrow} onClick={() => scrollBy(1)}>→</button>
      </div>

      <div
        ref={track}
        style={{
          display: 'flex',
          gap: 16,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: 8,
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {items.map((item) => (
          <Reel
            key={item.id}
            item={item}
            play={playing === item.id}
            onActivate={(on) => setPlaying(on ? item.id : null)}
          />
        ))}

        {moreHref && (
          <a
            href={moreHref}
            style={{
              flex: '0 0 clamp(170px, 45vw, 220px)',
              scrollSnapAlign: 'start',
              aspectRatio: '9 / 16',
              borderRadius: 'var(--r-lg)',
              border: '1px dashed rgba(246,243,238,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', padding: 20, textDecoration: 'none',
              color: 'rgba(246,243,238,0.75)',
            }}
            className="t-label"
          >
            Zobacz całe archiwum →
          </a>
        )}
      </div>
    </div>
  );
}
