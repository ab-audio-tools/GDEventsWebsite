import React from 'react';
import { getAssetPath } from '../utils/getAssetPath';

const Footer = () => (
  <footer className="footer">
    <div className="shell">
      <div className="footer__top">

        <div className="footer__brand">
          <a className="footer__lk" href="/">
            <img src={getAssetPath('/images/gde.webp')} alt="GD Events" />
            <b>GD&nbsp;EVENTS</b>
          </a>
          <p className="footer__tagline">
            Service tecnico audio, video e luci per eventi professionali. Milano, dal 2013.
          </p>
        </div>

        <div className="footer__cols">
          <div className="fcol">
            <h5>Servizi</h5>
            <a href="/servizi/convention">Convention</a>
            <a href="/servizi/concerti">Concerti</a>
            <a href="/servizi/illuminazione-architetturale">Illuminazione</a>
            <a href="/servizi/stand-fieristici">Stand fieristici</a>
            <a href="/servizi/produzione-eventi">Produzione eventi</a>
          </div>
          <div className="fcol">
            <h5>&nbsp;</h5>
            <a href="/servizi/eventi-aziendali">Eventi aziendali</a>
            <a href="/servizi/installazioni-fisse">Installazioni fisse</a>
            <a href="/servizi/teatro">Teatro</a>
            <a href="/servizi/vetrine">Vetrine</a>
            <a href="/servizi/eventi-privati">Eventi privati</a>
          </div>
          <div className="fcol">
            <h5>Social</h5>
            <a href="/#contatti">Contatti</a>
            <a href="https://www.instagram.com/gdevents.it" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/company/gd-events" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.facebook.com/gdevents.it" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
          <div className="fcol">
            <h5>Legale</h5>
            <a href="/privacy">Privacy policy</a>
            <a href="/termini">Termini di servizio</a>
          </div>
        </div>

      </div>

      <div className="footer__bottom">
        <span>© 2026 GD Events · P.IVA 07404250966 · Codice REA: MI-2020597</span>
        <span>Settimo Milanese · Milano · IT</span>
      </div>
    </div>
  </footer>
);

export default Footer;
