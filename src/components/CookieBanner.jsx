import React, { useState, useEffect } from 'react';

const CONSENT_KEY = 'gde_cookie_consent';

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try { localStorage.setItem(CONSENT_KEY, 'granted'); } catch {}
    window.dispatchEvent(new Event('gde:consent:granted'));
    setVisible(false);
  };

  const decline = () => {
    try { localStorage.setItem(CONSENT_KEY, 'denied'); } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-label="Impostazioni cookie" aria-live="polite">
      <div className="cookie-banner__inner">
        <p className="cookie-banner__text">
          Usiamo cookie analitici (Google Analytics) per capire come viene usato il sito.
          I dati sono anonimi.{' '}
          <a href="/privacy" className="cookie-banner__link">Informativa privacy</a>.
        </p>
        <div className="cookie-banner__actions">
          <button className="cookie-banner__btn cookie-banner__btn--secondary" onClick={decline}>
            Solo essenziali
          </button>
          <button className="cookie-banner__btn cookie-banner__btn--primary" onClick={accept}>
            Accetto
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
