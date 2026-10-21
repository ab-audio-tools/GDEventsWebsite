import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useRouter } from 'next/router';
import { getAssetPath } from '../utils/getAssetPath';
import { DURATION, EASE } from '../lib/motion';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const burgerRef = useRef(null);
  const menuRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const isHome = router.pathname === '/';
    if (!isHome) {
      setIsScrolled(true);
      return;
    }
    const threshold = window.innerHeight * 0.6;
    setIsScrolled(window.scrollY > threshold);
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [router.pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') { setIsOpen(false); burgerRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && menuRef.current) {
      const first = menuRef.current.querySelector('a, button, [tabindex]:not([tabindex="-1"])');
      first?.focus();
    }
  }, [isOpen]);

  const handleMenuKeyDown = (e) => {
    if (!menuRef.current || e.key !== 'Tab') return;
    const focusable = menuRef.current.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  };

  const scrollTo = useCallback((href, e) => {
    if (e) e.preventDefault();
    setIsOpen(false);
    const id = href.replace('#', '');
    if (id === 'top') {
      if (router.pathname !== '/') { router.push('/'); return; }
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if (router.pathname !== '/') { router.push('/' + href); }
  }, [router, prefersReducedMotion]);

  const navLinks = [
    { href: '#tecnica',  label: 'Tecnica' },
    { href: '#servizi',  label: 'Servizi' },
    { href: '#showreel', label: 'Showreel' },
    { href: '#blog',     label: 'Blog' },
    { href: '#contatti', label: 'Contatti' },
  ];

  const navxLinks = [
    { href: '#tecnica',  num: '01', label: 'Tecnica' },
    { href: '#servizi',  num: '02', label: 'Servizi' },
    { href: '#showreel', num: '03', label: 'Showreel' },
    { href: '#blog',     num: '04', label: 'Blog' },
    { href: '#contatti', num: '05', label: 'Contatti' },
  ];

  return (
    <>
      {/* TICKER */}
      <div className="ticker" role="marquee" aria-label="Informazioni GD Events">
        <div className="ticker__track">
          <span>Service AVL · Milano</span>
          <span>Audio</span>
          <span>Video</span>
          <span>Luci</span>
          <span>Dal 2013</span>
          <span>1800 m² di magazzino</span>
          <span>200+ eventi</span>
          <span>Service AVL · Milano</span>
          <span>Audio</span>
          <span>Video</span>
          <span>Luci</span>
          <span>Dal 2013</span>
          <span>1800 m² di magazzino</span>
          <span>200+ eventi</span>
        </div>
      </div>

      {/* NAV BAR */}
      <header className={`nav${isScrolled ? ' scrolled' : ''}`} id="nav">
        <div className="nav__inner">
          <a className="nav__brand" href="#top" onClick={(e) => scrollTo('#top', e)}>
            <img src={getAssetPath('/images/gde.webp')} alt="GD Events" width={32} height={32} />
            <span className="nav__wm">GD&nbsp;EVENTS</span>
          </a>

          <nav className="nav__menu" aria-label="Navigazione principale">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} onClick={(e) => scrollTo(href, e)}>{label}</a>
            ))}
          </nav>

          <div className="nav__right">
            <a href="tel:+390249452872" className="nav__phone">+39 02 49452872</a>
            <a className="nav__cta" href="#contact-form" onClick={(e) => scrollTo('#contact-form', e)}>
              Preventivo <span className="nav__arr">→</span>
            </a>
            <button
              ref={burgerRef}
              className={`nav__burger${isOpen ? ' open' : ''}`}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Chiudi menu' : 'Apri menu'}
              aria-expanded={isOpen}
              aria-controls="navx"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN NAV OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            className="navx"
            id="navx"
            role="dialog"
            aria-modal="true"
            aria-label="Menu di navigazione"
            initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(0 100% 0 0)' }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={handleMenuKeyDown}
          >
            <button className="navx__close" type="button" onClick={() => { setIsOpen(false); burgerRef.current?.focus(); }} aria-label="Chiudi menu">
              ✕
            </button>
            <div className="navx__inner">
              <nav className="navx__list">
                {navxLinks.map(({ href, num, label }, i) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={(e) => scrollTo(href, e)}
                    initial={{ y: prefersReducedMotion ? 0 : 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: prefersReducedMotion ? 0 : 0.1 + i * 0.07, duration: DURATION.normal, ease: EASE.out }}
                  >
                    <span className="navx__num">{num}</span>
                    <span className="navx__tx">{label}</span>
                  </motion.a>
                ))}
              </nav>
              <div className="navx__foot">
                <span className="navx__ph">
                  <a href="tel:+390249452872">+39 02 49452872</a>
                  {' · '}
                  <a href="mailto:info@gd-events.it">info@gd-events.it</a>
                </span>
                <span className="navx__soc">
                  <a href="https://www.instagram.com/gdevents.it" target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href="https://www.linkedin.com/company/gd-events" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
