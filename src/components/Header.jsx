/**
 * Header.jsx — Hero section della homepage
 * Scopo: prima sezione visiva con foto + overlay cinematico, headline editoriale,
 *        CTA primaria + ghost CTA, stats row nel footer.
 * Note SEO: h1.visually-hidden mantiene il testo per crawler.
 */
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getAssetPath } from '../utils/getAssetPath';
import { DURATION, EASE } from '../lib/motion';

const Header = () => {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren:   prefersReducedMotion ? 0 : 0.3,
      },
    },
  };

  const itemVariants = {
    hidden:   { y: prefersReducedMotion ? 0 : 40, opacity: 0 },
    visible:  { y: 0, opacity: 1, transition: { duration: prefersReducedMotion ? 0.01 : DURATION.normal, ease: EASE.out } },
  };

  const hstats = [
    { val: '1800', unit: 'm²',   label: 'Magazzino · Settimo M.' },
    { val: '180.000', unit: 'W', label: 'Potenza luci' },
    { val: '200+', unit: null,   label: 'Eventi realizzati' },
    { val: '2013', unit: null,   label: 'Dal' },
  ];

  const scrollTo = (id, e) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const tickerH = document.querySelector('.ticker')?.offsetHeight ?? 0;
    const navH    = document.querySelector('.nav')?.offsetHeight    ?? 0;
    const y = el.getBoundingClientRect().top + window.scrollY - tickerH - navH - 10;
    window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const openShowreel = (e) => {
    e.preventDefault();
    scrollTo('showreel', null);
  };

  return (
    <section id="top">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${getAssetPath('/images/concert.webp')})` }}
        aria-hidden="true"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-beam"    aria-hidden="true" />
      <div className="hero-grain"   aria-hidden="true" />

      <motion.div
        className="header-content"
        variants={containerVariants}
        initial={false}
        animate="visible"
      >
        <div className="header-content-box">
          <h1 className="visually-hidden">Service Audio Video Luci a Milano — GD Events</h1>

          <motion.p className="hero-eyebrow" variants={itemVariants}>
            <span className="eyebrow-rule" aria-hidden="true" />
            Service Audio · Video · Luci — Milano
          </motion.p>

          <motion.h2 className="hero-headline" variants={itemVariants}>
            La tua{' '}<em>visione</em>,{' '}<span style={{whiteSpace:'nowrap'}}>eventi indimenticabili.</span>
          </motion.h2>

          <motion.p className="hero-sub" variants={itemVariants}>
            Progettiamo e realizziamo l&apos;impianto tecnico completo di convention, concerti,
            fiere e installazioni — dal concept alla regia live. Un solo team, dal 2013,
            in tutta la Lombardia.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <a
              className="hero-cta-primary"
              href="#contatti"
              onClick={(e) => scrollTo('contatti', e)}
            >
              Inizia il tuo progetto <span className="cta-arr">→</span>
            </a>
            <a
              className="hero-cta-ghost"
              href="#showreel"
              onClick={openShowreel}
            >
              <span className="cta-play">▶</span>
              Guarda lo showreel
            </a>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div className="hero-stats" variants={containerVariants}>
          {hstats.map((s, i) => (
            <motion.div key={i} className="hstat" variants={itemVariants}>
              <b>
                {s.val}{s.unit && <>&nbsp;<em>{s.unit}</em></>}
              </b>
              <span>{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Header;
