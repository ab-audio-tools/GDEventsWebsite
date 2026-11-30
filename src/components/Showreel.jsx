import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';
import { getAssetPath } from '../utils/getAssetPath';
import { DURATION, EASE } from '../lib/motion';

const CLIP_DURATION = 5400;

const clips = [
  { img: getAssetPath('/images/convention-studio.webp'),          cat: 'Convention',       loc: 'Regia · Streaming' },
  { img: getAssetPath('/images/concerti-open-air.webp'),          cat: 'Concerti',         loc: 'Live · Milano' },
  { img: getAssetPath('/images/eventi-aziendali-audience.webp'), cat: 'Corporate',        loc: 'Eventi aziendali' },
  { img: getAssetPath('/images/teatro-palco.webp'),               cat: 'Teatro',           loc: 'Spettacolo dal vivo' },
  { img: getAssetPath('/images/illuminazione-architettura.webp'), cat: 'Architetturale',   loc: 'Illuminazione' },
  { img: getAssetPath('/images/produzione-regia.webp'),           cat: 'Produzione',       loc: 'Regia tecnica' },
  { img: getAssetPath('/images/stand-fiera-avl.webp'),            cat: 'Fiere',            loc: 'Stand fieristici' },
  { img: getAssetPath('/images/wedding-night.webp'),              cat: 'Matrimoni · Feste', loc: 'Eventi privati' },
];

const pad = (n) => (n < 10 ? '0' : '') + n;

const Showreel = () => {
  const prefersReducedMotion = useReducedMotionSafe();
  const [isOpen, setIsOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const rafRef   = useRef(null);
  const t0Ref    = useRef(0);

  const advance = useCallback(() => {
    setIdx((prev) => (prev + 1) % clips.length);
    t0Ref.current = performance.now();
    setProgress(0);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    t0Ref.current = performance.now();

    const tick = () => {
      const p = Math.min(1, (performance.now() - t0Ref.current) / CLIP_DURATION);
      setProgress(p);
      if (p < 1) { rafRef.current = requestAnimationFrame(tick); }
    };
    rafRef.current = requestAnimationFrame(tick);
    timerRef.current = setInterval(advance, CLIP_DURATION);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearInterval(timerRef.current);
    };
  }, [isOpen, advance]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const openReel = (e) => {
    e.preventDefault();
    setIdx(0);
    setProgress(0);
    setIsOpen(true);
  };

  return (
    <section className="showreel" id="showreel">
      <img
        className="showreel__bg"
        src={getAssetPath('/images/concerti-led-wall.webp')}
        alt="Regia tecnica GD Events"
        aria-hidden="true"
      />
      <div className="showreel__wash" aria-hidden="true" />
      <div className="showreel__content">
        <p className="showreel__eyebrow">
          <span className="eyebrow-rule" aria-hidden="true" />
          Showreel 2026
        </p>
        <h2 className="showreel__title">
          Sei mesi di eventi, <em>novanta</em> secondi di luce.
        </h2>
        <button className="play-btn" onClick={openReel} aria-label="Riproduci lo showreel">
          <span className="play-btn__icon" aria-hidden="true">▶</span>
          <span className="play-btn__ring" aria-hidden="true" />
          <span className="play-btn__lbl">
            Riproduci lo showreel
            <small>01:28 · 4K</small>
          </span>
        </button>
      </div>

      {/* Reel player — inline, expands within this section */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="reel"
            role="dialog"
            aria-modal="true"
            aria-label="Showreel GD Events"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
          >
            {/* Slides */}
            <div className="reel__stage">
              {clips.map((c, i) => (
                <motion.div
                  key={i}
                  className="reel__slide"
                  style={{ backgroundImage: `url(${c.img})` }}
                  animate={{ opacity: i === idx ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                />
              ))}
            </div>
            <div className="reel__vign" aria-hidden="true" />

            {/* Top bar */}
            <div className="reel__top">
              <p className="showreel__eyebrow" style={{ color: 'rgba(255,255,255,0.7)' }}>
                <span className="eyebrow-rule" aria-hidden="true" />
                Showreel 2026
              </p>
              <span className="reel__count">{pad(idx + 1)} / {pad(clips.length)}</span>
            </div>

            {/* Bottom bar */}
            <div className="reel__bottom">
              <div className="reel__cap">
                <span className="reel__cat">{clips[idx].cat}</span>
                <span className="reel__loc">{clips[idx].loc}</span>
              </div>
              <div className="reel__bar">
                <span className="reel__fill" style={{ width: `${progress * 100}%` }} />
              </div>
            </div>

            <button className="reel__close" onClick={() => setIsOpen(false)} aria-label="Chiudi showreel">
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Showreel;
