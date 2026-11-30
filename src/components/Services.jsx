import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';
import { useInView } from 'react-intersection-observer';
import { DURATION, EASE } from '../lib/motion';

const tcells = [
  {
    lbl: 'Magazzino',
    desc: '1800 m² a Settimo Milanese: audio, video e luci sempre disponibili, logistica risolta.',
    val: '1800',
    unit: 'm²',
  },
  {
    lbl: 'Esperienza',
    desc: 'Dal 2013 al servizio di eventi professionali a Milano e in tutta la Lombardia.',
    val: 'Dal',
    unit: '2013',
  },
  {
    lbl: 'Potenza luci',
    desc: '180.000 W con fixture professionali — ETC, ARRI, Clay Paky. Qualsiasi spazio, qualsiasi concept.',
    val: '180.000',
    unit: 'W',
  },
  {
    lbl: 'Track record',
    desc: 'Dai palchi ai matrimoni, dalle fiere ai musei. Ogni progetto con la stessa cura tecnica.',
    val: '200+',
    unit: 'eventi',
  },
];

const Services = () => {
  const prefersReducedMotion = useReducedMotionSafe();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const cellVariants = {
    hidden:   { y: prefersReducedMotion ? 0 : 30, opacity: 0 },
    visible:  (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: prefersReducedMotion ? 0 : i * 0.1, duration: DURATION.normal, ease: EASE.out },
    }),
  };

  return (
    <section id="tecnica" className="section tecnica">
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
            <span className="eyebrow-num">01</span> Tecnica
          </p>
          <h2 className="section__title">
            Macchina tecnica <em>pronta</em>, crew che sa cosa fare.
          </h2>
          <p className="section__lead">
            Niente improvvisazione: magazzino, attrezzatura e persone sono già in moto quando ci chiami.
            Ecco cosa c&apos;è dietro ogni evento.
          </p>
        </div>

        <div className="tecnica__grid">
          {tcells.map((c, i) => (
            <motion.div
              key={i}
              className="tcell"
              custom={i}
              variants={cellVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <span className="tcell__lbl">{c.lbl}</span>
              <p className="tcell__desc">{c.desc}</p>
              <div className="tcell__val">
                {c.val}&nbsp;<em>{c.unit}</em>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
