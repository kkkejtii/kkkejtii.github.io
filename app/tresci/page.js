'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import { content, allTypes, allBrands } from '../../lib/content';

const ease = [0.25, 0.46, 0.45, 0.94];

/* ── Miniatura: wideo gra po najechaniu, zdjęcie stoi ───────────── */
function Media({ item, play }) {
  const vid = useRef(null);

  useEffect(() => {
    const el = vid.current;
    if (!el) return;
    if (play) { el.play?.().catch(() => {}); }
    else { el.pause?.(); el.currentTime = 0; }
  }, [play]);

  if (item.media.kind === 'video') {
    return (
      <video
        ref={vid}
        src={item.media.src}
        poster={item.media.poster}
        muted
        loop
        playsInline
        preload="metadata"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  return (
    <Image
      src={item.media.src}
      alt={item.title}
      fill
      style={{ objectFit: 'cover', objectPosition: item.media.position || 'center top' }}
      sizes="(max-width: 960px) 50vw, 33vw"
    />
  );
}

/* ── Lightbox ───────────────────────────────────────────────────── */
function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease }}
      className="lightbox"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: 24, right: 32, zIndex: 10,
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-primary)', fontSize: 12, fontWeight: 400,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'rgba(248,247,244,0.45)', display: 'flex', alignItems: 'center', gap: 8,
        }}
      >
        Zamknij
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </button>

      {[
        { label: '←', fn: onPrev, pos: { left: 24 } },
        { label: '→', fn: onNext, pos: { right: 24 } },
      ].map(({ label, fn, pos }) => (
        <button
          key={label}
          onClick={(e) => { e.stopPropagation(); fn(); }}
          style={{
            position: 'absolute', top: '50%', transform: 'translateY(-50%)',
            ...pos, zIndex: 10,
            background: 'none', border: '1px solid rgba(248,247,244,0.12)',
            borderRadius: 'var(--r-sm)', color: 'rgba(248,247,244,0.5)', cursor: 'pointer',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-primary)', fontSize: 18,
          }}
        >
          {label}
        </button>
      ))}

      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease }}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: item.media.aspect === '9/16' ? 'min(420px, 86vw)' : 'min(720px, 88vw)',
          maxHeight: '82vh', width: '100%',
          aspectRatio: item.media.aspect || '4/5',
          borderRadius: 'var(--r-lg)', position: 'relative', overflow: 'hidden',
          background: 'var(--surface-dark)',
        }}
      >
        {item.media.kind === 'video' ? (
          <video
            src={item.media.src}
            poster={item.media.poster}
            controls
            autoPlay
            loop
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <Image
            src={item.media.src}
            alt={item.title}
            fill
            style={{ objectFit: 'cover', objectPosition: item.media.position || 'center top' }}
            sizes="720px"
          />
        )}
      </motion.div>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', maxWidth: 'min(520px, 86vw)',
        }}
      >
        <p className="t-label" style={{ color: 'rgba(248,247,244,0.45)', marginBottom: 6 }}>
          {item.brand} · {item.type}
        </p>
        <p style={{
          fontFamily: 'var(--font-primary)', fontWeight: 200,
          fontSize: 22, letterSpacing: '-0.025em', color: 'var(--white)',
        }}>
          {item.title}
        </p>
        {item.note && (
          <p className="t-caption" style={{ color: 'rgba(248,247,244,0.4)', marginTop: 8 }}>
            {item.note}
          </p>
        )}
      </div>
    </motion.div>
  );
}

/* ── Karta w siatce ─────────────────────────────────────────────── */
function ContentCard({ item, index, onClick }) {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-40px' });
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="masonry-item"
      initial={{ opacity: 0, y: 24 }}
      animate={v ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 6) * 0.06, ease }}
    >
      <motion.button
        onClick={() => onClick(item)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3, ease }}
        style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}
      >
        <div
          className="relative"
          style={{
            aspectRatio: item.media.aspect,
            background: 'var(--beige-lt)',
            borderRadius: 'var(--r-lg)',
            overflow: 'hidden',
            border: '1px solid rgba(17,17,17,0.06)',
            position: 'relative',
          }}
        >
          <Media item={item} play={hover} />

          {/* Znacznik typu */}
          <div style={{
            position: 'absolute', top: 14, left: 14, zIndex: 3,
            background: 'rgba(17,17,17,0.5)', backdropFilter: 'blur(8px)',
            borderRadius: 6, padding: '4px 10px',
          }}>
            <span className="t-label" style={{ color: 'rgba(248,247,244,0.65)', fontSize: 9 }}>
              {item.type}
            </span>
          </div>

          {/* Ikona play dla wideo */}
          {item.media.kind === 'video' && (
            <div style={{
              position: 'absolute', bottom: 14, right: 14, zIndex: 3,
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(17,17,17,0.45)', backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                <path d="M0 0l10 6-10 6V0z" fill="rgba(248,247,244,0.85)" />
              </svg>
            </div>
          )}
        </div>

        <div style={{ padding: '12px 4px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <div>
            <p style={{
              fontFamily: 'var(--font-primary)', fontWeight: 300,
              fontSize: 15, letterSpacing: '-0.015em', color: 'var(--warm-black)', marginBottom: 3,
            }}>
              {item.title}
            </p>
            <p className="t-caption">{item.brand}</p>
          </div>
          <span className="t-label" style={{ flexShrink: 0, marginTop: 2 }}>{item.year}</span>
        </div>
      </motion.button>
    </motion.div>
  );
}

/* ── Strona ─────────────────────────────────────────────────────── */
export default function TresciPage() {
  const [type, setType] = useState('Wszystko');
  const [brand, setBrand] = useState('Wszystkie marki');
  const [lbItem, setLbItem] = useState(null);
  const [lbIdx, setLbIdx] = useState(0);

  const filtered = content.filter(
    (c) =>
      (type === 'Wszystko' || c.type === type) &&
      (brand === 'Wszystkie marki' || c.brand === brand)
  );

  const open = useCallback((item) => {
    setLbIdx(filtered.findIndex((c) => c.id === item.id));
    setLbItem(item);
  }, [filtered]);

  const close = () => setLbItem(null);
  const prev = () => { const i = (lbIdx - 1 + filtered.length) % filtered.length; setLbIdx(i); setLbItem(filtered[i]); };
  const next = () => { const i = (lbIdx + 1) % filtered.length; setLbIdx(i); setLbItem(filtered[i]); };

  return (
    <>
      <Nav />

      <main style={{ background: 'var(--off-white)', minHeight: '100vh' }}>

        {/* ── Nagłówek ──────────────────────────────────────────── */}
        <div style={{
          position: 'relative', overflow: 'hidden',
          paddingTop: 'calc(64px + clamp(56px, 8vw, 96px))',
          paddingBottom: 'clamp(56px, 8vw, 96px)',
          paddingLeft: 'var(--gutter)', paddingRight: 'var(--gutter)',
          background: 'var(--warm-black)',
        }}>
          <Image src="/photo-2.webp" alt="" fill priority style={{ objectFit: 'cover', objectPosition: '50% 35%' }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(8,6,4,0.66) 0%, rgba(8,6,4,0.54) 60%, rgba(8,6,4,0.74) 100%)',
          }} />
          <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="t-label"
              style={{ color: 'rgba(248,247,244,0.3)', marginBottom: 24 }}
            >
              Archiwum treści · {content.length} materiałów
            </motion.p>

            <div style={{ overflow: 'hidden' }}>
              <motion.h1
                initial={{ y: '102%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.0, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="t-display"
                style={{ fontSize: 'clamp(44px, 8vw, 112px)', color: 'var(--white)' }}
              >
                Treści
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              style={{
                fontFamily: 'var(--font-primary)', fontWeight: 300,
                fontSize: 'clamp(14px, 1.8vw, 18px)', color: 'rgba(248,247,244,0.4)',
                maxWidth: 460, marginTop: 20, lineHeight: 1.65, letterSpacing: '-0.01em',
              }}
            >
              Rolki, wideo, posty i materiały drukowane, które zrobiłam dla marek —
              pojedyncze materiały, nie opisy projektów.
            </motion.p>
          </div>
        </div>

        {/* ── Filtry ────────────────────────────────────────────── */}
        <div style={{
          position: 'sticky', top: 64, zIndex: 50,
          background: 'rgba(248,247,244,0.92)',
          backdropFilter: 'blur(20px) saturate(1.8)',
          borderBottom: '1px solid var(--border)',
          padding: '14px var(--gutter)',
        }}>
          <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="t-label" style={{ marginRight: 8, color: 'var(--beige-dark)', flexShrink: 0 }}>Typ:</span>
              {allTypes.map((t) => (
                <button key={t} onClick={() => setType(t)} className={`pill ${type === t ? 'active' : ''}`}>
                  {t}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="t-label" style={{ marginRight: 8, color: 'var(--beige-dark)', flexShrink: 0 }}>Marka:</span>
              {allBrands.map((b) => (
                <button key={b} onClick={() => setBrand(b)} className={`pill ${brand === b ? 'active' : ''}`}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Siatka ────────────────────────────────────────────── */}
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: 'clamp(32px, 5vw, 56px) var(--gutter) var(--section-v)' }}>
          <p className="t-caption" style={{ marginBottom: 28 }}>
            {filtered.length} {filtered.length === 1 ? 'materiał' : filtered.length < 5 ? 'materiały' : 'materiałów'}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${type}-${brand}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="masonry"
            >
              {filtered.map((item, i) => (
                <ContentCard key={item.id} item={item} index={i} onClick={open} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ fontFamily: 'var(--font-primary)', fontWeight: 200, fontSize: 24, letterSpacing: '-0.025em', color: 'var(--mid-gray)' }}>
                Brak materiałów w tym wyborze.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <AnimatePresence>
        {lbItem && <Lightbox item={lbItem} onClose={close} onPrev={prev} onNext={next} />}
      </AnimatePresence>
    </>
  );
}
