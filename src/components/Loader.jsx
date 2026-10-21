import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { getAssetPath } from '../utils/getAssetPath';

const FIXTURES = 7;
const DURATION_MS = 1300;

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const ivRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const start = Date.now();

    ivRef.current = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / DURATION_MS);
      setProgress(easeInOutCubic(p));
      if (p >= 1) clearInterval(ivRef.current);
    }, 30);

    return () => {
      clearInterval(ivRef.current);
      document.documentElement.style.overflow = '';
    };
  }, []);

  const pct = Math.round(progress * 100);
  const litCount = Math.round(progress * FIXTURES);

  return (
    <motion.div
      id="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeOut' } }}
      style={{ '--p': progress }}
    >
      <div className="loader__glow" aria-hidden="true" />
      <div className="loader__core">
        <div className="loader__logo">
          <span className="loader__halo" aria-hidden="true" />
          <img src={getAssetPath('/images/gde.webp')} alt="GD Events" />
        </div>
        <span className="loader__wm">GD&nbsp;EVENTS</span>
        <div className="loader__truss" aria-hidden="true">
          <span className="loader__bar" />
          <span className="loader__fixtures">
            {Array.from({ length: FIXTURES }, (_, i) => (
              <i key={i} className={i < litCount ? 'on' : ''} />
            ))}
          </span>
        </div>
        <div className="loader__meta">
          <span className="loader__target">Service AVL · Milano</span>
          <span className="loader__pct">{String(pct).padStart(3, '0')}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
