/**
 * _app.jsx — Wrapper globale dell'applicazione Next.js
 * -----------------------------------------------
 * Scopo: punto di montaggio unico per tutti gli import CSS globali,
 *        il font self-hosted, il Loader e la Navigation persistente.
 * Dipendenze: Navigation, Loader, Cursor, next/font/google, tutti i CSS
 * Esporta: default App (componente radice Next.js)
 *
 * Pattern Loader overlay (NON ternario):
 *   Il Loader è renderizzato in parallelo a <Component />, non in alternativa.
 *   Storia del bug SSG: con il pattern `isLoading ? <Loader> : <Component>`,
 *   Next.js escludeva <Component> dall'HTML statico generato a build time,
 *   perché isLoading=true è il valore iniziale di useState e useEffect
 *   non gira durante la pre-renderizzazione statica (SSG). Risultato:
 *   meta tag assenti e body vuoto nell'HTML crawlato da Google.
 *   Soluzione: <Component> è sempre nel DOM; il Loader è un overlay
 *   position:fixed che lo copre visivamente finché isLoading=true.
 *
 * Import CSS centralizzati:
 *   Tutti i CSS sono importati qui e non nei singoli componenti
 *   perché Next.js (con output:'export') non supporta import CSS
 *   globali fuori da _app.jsx. Importarli nei componenti causa
 *   il build error "Global CSS cannot be imported from files other
 *   than your Custom App".
 */

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Space_Grotesk, Bodoni_Moda, Space_Mono } from 'next/font/google';
import Navigation from '../components/Navigation';
import Loader from '../components/Loader';
import Cursor from '../components/Cursor';
import WhatsAppButton from '../components/WhatsAppButton';
import CookieBanner from '../components/CookieBanner';

// CSS globali — tutti centralizzati qui (vedi nota sopra)
import '../styles/tokens.css';
import '../styles/index.css';
import '../styles/App.css';
import '../styles/Blog.css';
import '../styles/BlogPost.css';
import '../styles/Contact.css';
import '../styles/Cursor.css';
import '../styles/Footer.css';
import '../styles/Header.css';
import '../styles/Loader.css';
import '../styles/Navigation.css';
import '../styles/ServicePage.css';
import '../styles/ServicesSidebar.css';
import '../styles/Services.css';
import '../styles/CookieBanner.css';
import '../styles/Legal.css';
import '../styles/ServicesGallery.css';
import '../styles/Showreel.css';
import '../styles/WhatsAppButton.css';

/**
 * Font self-hosted tramite next/font/google.
 * I file woff2 vengono scaricati a build time e serviti
 * localmente, eliminando il round-trip DNS verso fonts.googleapis.com
 * e migliorando LCP. display:'swap' previene il FOIT.
 * Pesi caricati: 300 (Header subtitle), 400, 500, 600, 700.
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-mono',
});

/**
 * App
 * Componente radice — wrappa ogni pagina del sito.
 *
 * @param {React.ComponentType} Component - Pagina corrente (da Next.js router)
 * @param {object} pageProps - Props pre-fetchate da getStaticProps
 * @returns {JSX.Element}
 */
const GA_ID = 'G-TF90EZE3NB';

function loadGA() {
  if (typeof window === 'undefined' || window.__gaLoaded) return;
  window.__gaLoaded = true;
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  script.async = true;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

export default function App({ Component, pageProps }) {
  // Parte da false: il loader NON finisce nell'HTML statico generato a build time.
  // Questo elimina il flash su ogni reload per i visitatori di ritorno (hydration mismatch).
  // Il loader viene aggiunto via useEffect solo alla prima visita della sessione.
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    let alreadySeen = false;
    try { alreadySeen = !!sessionStorage.getItem('gde_loaded'); } catch {}
    if (alreadySeen) return;
    // Prima visita: mostra il loader. La key viene settata quando il loader esce,
    // così in React Strict Mode (dev) il timer cancellato non imposta mai la key
    // e il secondo effect la gestisce correttamente.
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      try { sessionStorage.setItem('gde_loaded', '1'); } catch {}
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      if (localStorage.getItem('gde_cookie_consent') === 'granted') loadGA();
    } catch {}
    const handler = () => loadGA();
    window.addEventListener('gde:consent:granted', handler);
    return () => window.removeEventListener('gde:consent:granted', handler);
  }, []);

  return (
    <div id="all" className={`${spaceGrotesk.className} ${spaceGrotesk.variable} ${bodoniModa.variable} ${spaceMono.variable}`}>
      {/* C5: skip-to-content link (WCAG 2.4.1) — visibile solo al focus da tastiera */}
      <a href="#main-content" className="skip-link">
        Vai al contenuto principale
      </a>
      <Cursor />
      {/* A8: AnimatePresence abilita l'exit animation del Loader */}
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" />}
      </AnimatePresence>
      <Navigation />
      <main id="main-content">
        <Component {...pageProps} />
      </main>
      <WhatsAppButton />
      <CookieBanner />
    </div>
  );
}
