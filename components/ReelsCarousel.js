'use client';

/**
 * Karuzela rolek dla landing page'y (/lp/*).
 *
 * Układ: środkowy kadr duży i ostry, sąsiednie mniejsze i przygaszone —
 * przewijanie scroll-snapem, więc na telefonie działa gestem, a na desktopie
 * strzałkami pod karuzelą. Nad nią zakładki z kategoriami.
 *
 * Materiały pochodzą z lib/content.js — tego samego źródła co strona /tresci.
 * Kolejność i wykluczenia dla landingu: LANDING_ORDER, LANDING_EXCLUDE_CATS.
 */

import { useRef, useState, useEffect, useCallback } from 'react';
import {
  content, CATEGORIES, LANDING_ORDER, LANDING_EXCLUDE_CATS, LANDING_EXCLUDE_IDS,
} from '../lib/content';

/* Rolki na landing: bez kategorii wykluczonych, w zadanej kolejności */
function landingReels(limit) {
  const pool = content.filter(
    (c) =>
      c.media.kind === 'video' &&
      !LANDING_EXCLUDE_CATS.includes(c.cat) &&
      !LANDING_EXCLUDE_IDS.includes(c.id)
  );
  const rank = (c) => {
    const i = LANDING_ORDER.indexOf(c.id);
    return i === -1 ? LANDING_ORDER.length + 1 : i;
  };
  return [...pool].sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}

function Slide({ item, active, onActivate }) {
  const vid = useRef(null);

  useEffect(() => {
    const el = vid.current;
    if (!el) return;
    if (active) el.play?.().catch(() => {});
    else { el.pause?.(); el.currentTime = 0; }
  }, [active]);

  return (
    <figure
      data-slide
      onMouseEnter={() => onActivate(true)}
      onMouseLeave={() => onActivate(false)}
      onClick={() => onActivate(!active)}
      style={{
        margin: 0,
        flex: '0 0 clamp(190px, 46vw, 260px)',
        scrollSnapAlign: 'center',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        minWidth: 0,
      }}
    >
      <div
        data-card
        style={{
          aspectRatio: '9 / 16',
          borderRadius: 'var(--r-lg)',
          overflow: 'hidden',
          background: 'var(--charcoal)',
          position: 'relative',
          transformOrigin: 'center center',
          transition: 'transform 320ms cubic-bezier(.22,1,.36,1), opacity 320ms, box-shadow 320ms',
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
        {!active && (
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
      <figcaption
        data-caption
        style={{ display: 'flex', flexDirection: 'column', gap: 2, transition: 'opacity 320ms, transform 320ms cubic-bezier(.22,1,.36,1)' }}
      >
        <span className="t-subheading" style={{ fontSize: 14, color: 'var(--off-white)' }}>
          {item.title}
        </span>
        <span className="t-caption" style={{ color: 'rgba(246,243,238,0.5)' }}>
          {item.brand}
        </span>
      </figcaption>
    </figure>
  );
}

export default function ReelsCarousel({ limit = 24, moreHref = '/tresci' }) {
  const all = landingReels(limit);
  const cats = CATEGORIES.filter((c) => all.some((r) => r.cat === c));

  const [cat, setCat] = useState('Wszystkie');
  const [playing, setPlaying] = useState(null);
  const track = useRef(null);

  const items = cat === 'Wszystkie' ? all : all.filter((r) => r.cat === cat);

  /* Skalowanie kadrów według odległości od środka — stąd efekt wyróżnionego środka */
  const shape = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    el.querySelectorAll('[data-slide]').forEach((fig) => {
      const card = fig.querySelector('[data-card]');
      const cap = fig.querySelector('[data-caption]');
      if (!card) return;
      const c = fig.offsetLeft + fig.offsetWidth / 2;
      const d = Math.min(Math.abs(c - mid) / (el.clientWidth / 2), 1);
      const scale = 1.16 - d * 0.3;
      card.style.transform = `scale(${scale.toFixed(3)})`;
      card.style.opacity = (1 - d * 0.45).toFixed(3);
      card.style.boxShadow = d < 0.25 ? '0 30px 70px rgba(0,0,0,0.45)' : 'none';
      if (cap) {
        // kadr skaluje się od środka, więc podpis musi zejść o połowę przyrostu wysokości
        cap.style.transform = `translateY(${(((scale - 1) * card.offsetHeight) / 2).toFixed(1)}px)`;
        cap.style.opacity = (1 - d * 0.75).toFixed(3);
      }
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(shape);
    };
    shape();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [shape, items.length]);

  useEffect(() => {
    const el = track.current;
    if (el) { el.scrollTo({ left: 0 }); requestAnimationFrame(shape); }
    setPlaying(null);
  }, [cat, shape]);

  const step = (dir) => {
    const el = track.current;
    if (!el) return;
    const fig = el.querySelector('[data-slide]');
    const w = fig ? fig.offsetWidth + 20 : 240;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  const pill = (on) => ({
    padding: '9px 18px',
    borderRadius: 999,
    border: `1px solid ${on ? 'var(--off-white)' : 'rgba(246,243,238,0.28)'}`,
    background: on ? 'var(--off-white)' : 'transparent',
    color: on ? 'var(--warm-black)' : 'rgba(246,243,238,0.8)',
    fontFamily: 'var(--font-primary)',
    fontSize: 13,
    letterSpacing: '0.01em',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'background 200ms, color 200ms, border-color 200ms',
  });

  const arrow = {
    width: 42, height: 42, borderRadius: '50%',
    border: '1px solid rgba(246,243,238,0.25)',
    background: 'transparent', color: 'var(--off-white)',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 17, lineHeight: 1,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      {/* zakładki */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
        {['Wszystkie', ...cats].map((c) => (
          <button key={c} type="button" style={pill(cat === c)} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
        <a href={moreHref} style={{ ...pill(false), textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          Zobacz wszystkie <span aria-hidden>→</span>
        </a>
      </div>

      {/* tor */}
      <div
        ref={track}
        style={{
          display: 'flex',
          gap: 20,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingTop: 34,
          paddingBottom: 60,
          paddingInline: 'max(12px, calc(50% - clamp(95px, 23vw, 130px)))',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {items.map((item) => (
          <Slide
            key={item.id}
            item={item}
            active={playing === item.id}
            onActivate={(on) => setPlaying(on ? item.id : null)}
          />
        ))}
      </div>

      {/* strzałki */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
        <button type="button" aria-label="Poprzednia rolka" style={arrow} onClick={() => step(-1)}>←</button>
        <button type="button" aria-label="Następna rolka" style={arrow} onClick={() => step(1)}>→</button>
      </div>
    </div>
  );
}
