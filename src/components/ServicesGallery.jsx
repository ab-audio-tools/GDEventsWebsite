import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';
import { useInView } from 'react-intersection-observer';
import { getAssetPath } from '../utils/getAssetPath';
import { DURATION, EASE } from '../lib/motion';

const MotionLink = motion(Link);

const svcItems = [
  { img: getAssetPath('/images/convention-studio.webp'),            cat: 'Regia · Streaming',    title: 'Convention',         slug: 'convention' },
  { img: getAssetPath('/images/concert.webp'),                     cat: 'Audio · Luci · Video', title: 'Concerti',           slug: 'concerti' },
  { img: getAssetPath('/images/illum_arch.webp'),                  cat: 'Illuminazione',        title: 'Architetturale',     slug: 'illuminazione-architetturale' },
  { img: getAssetPath('/images/stand_fiera.webp'),                 cat: 'Fiere · Retail',       title: 'Stand fieristici',   slug: 'stand-fieristici' },
  { img: getAssetPath('/images/produzione-regia.webp'),             cat: 'Regia tecnica',        title: 'Produzione',         slug: 'produzione-eventi' },
  { img: getAssetPath('/images/eventi-aziendali-audience.webp'),   cat: 'Corporate',            title: 'Eventi aziendali',   slug: 'eventi-aziendali' },
  { img: getAssetPath('/images/teatro-palco.webp'),                 cat: 'Spettacolo dal vivo',  title: 'Teatro',             slug: 'teatro' },
  { img: getAssetPath('/images/wedding-night.webp'),                cat: 'Matrimoni · Feste',    title: 'Eventi privati',     slug: 'eventi-privati' },
];

const ServicesGallery = () => {
  const prefersReducedMotion = useReducedMotionSafe();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="servizi" className="section servizi">
      <div className="shell">
        <div
          className="section__head"
          ref={ref}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(26px)',
            transition: `opacity 0.9s ${EASE.out}, transform 0.9s ${EASE.out}`,
          }}
        >
          <p className="section__eyebrow">
            <span className="eyebrow-num">02</span> Servizi
          </p>
          <h2 className="section__title">
            Un service, <em>ogni</em> tipo di evento.
          </h2>
          <p className="section__lead">
            Audio, video e luci progettati su misura dello spazio, del pubblico e del messaggio.
            Esplora le aree in cui lavoriamo ogni giorno.
          </p>
        </div>

        <div className="servizi__grid">
          {svcItems.map((item, i) => (
            <MotionLink
              key={i}
              href={`/servizi/${item.slug}`}
              className="svc"
              initial={{ y: prefersReducedMotion ? 0 : 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: prefersReducedMotion ? 0 : (i % 4) * 0.08 + 0.1, duration: DURATION.normal, ease: EASE.out }}
              whileHover={prefersReducedMotion ? {} : { y: -6 }}
            >
              <img src={item.img} alt={item.title} loading="lazy" />
              <span className="svc__scrim" aria-hidden="true" />
              <div className="svc__body">
                <span className="svc__cat">{item.cat}</span>
                <h3 className="svc__title">{item.title}</h3>
              </div>
              <span className="svc__arrow" aria-hidden="true">→</span>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGallery;
