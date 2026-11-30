/**
 * Contact.jsx — Sezione contatti e form preventivo
 * Mantiene l'integrazione EmailJS.
 * Campi: nome, email, tipo di evento (testo), messaggio.
 */
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';
import { useInView } from 'react-intersection-observer';
import emailjs from '@emailjs/browser';
import { DURATION, EASE } from '../lib/motion';

const SERVICE_OPTIONS = [
  'Convention', 'Stand fieristici', 'Concerti', 'Illuminazione architetturale',
  'Installazioni fisse', 'Produzione eventi', 'Eventi aziendali', 'Teatro',
  'Vetrine', 'Eventi privati', 'Altro...',
];

function CustomSelect({ name, value, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const close = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const pick = (val) => { onChange({ target: { name, value: val } }); setOpen(false); };

  return (
    <div className="csel" ref={wrapRef}>
      <button
        type="button"
        className={`csel__trigger${!value ? ' csel__trigger--empty' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value || placeholder}</span>
        <span className={`csel__chevron${open ? ' csel__chevron--open' : ''}`} aria-hidden="true">▾</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            className="csel__list"
            role="listbox"
            initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.96 }}
            transition={{ duration: 0.16, ease: [0, 0, 0.2, 1] }}
            style={{ transformOrigin: 'top' }}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <li
                key={opt}
                role="option"
                aria-selected={value === opt}
                className={`csel__opt${value === opt ? ' csel__opt--active' : ''}`}
                onClick={() => pick(opt)}
              >
                {opt}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const contactLines = [
  { k: 'Telefono', v: '+39 02 49452872', href: 'tel:+390249452872' },
  { k: 'Email',    v: 'info@gd-events.it', href: 'mailto:info@gd-events.it' },
  { k: 'Sede',     v: 'Via Galvani 36, Settimo Milanese (MI)', href: 'https://maps.google.com/?q=Via+Galvani+36,+Settimo+Milanese,+MI' },
  { k: 'Area',     v: 'Lombardia · Nord Italia · CH · FR', href: null },
];

const Contact = () => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotionSafe();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const [formData, setFormData] = useState({
    name:        '',
    email:       '',
    service:     '',
    event_date:  '',
    message:     '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey && emailjs && typeof emailjs.init === 'function') {
      try { emailjs.init(publicKey); } catch (_) {}
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const serviceId              = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId             = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const autoresponseTemplateId = process.env.NEXT_PUBLIC_EMAILJS_AUTORESPONSE_TEMPLATE_ID;
      const publicKey              = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !autoresponseTemplateId || !publicKey) {
        throw new Error('Configurazione EmailJS mancante.');
      }

      await emailjs.send(serviceId, templateId, {
        name:       formData.name,
        email:      formData.email,
        title:      formData.service,
        message:    formData.message,
        data_evento: formData.event_date,
      }, publicKey);

      const clientEmail = formData.email?.trim();
      if (clientEmail && /@/.test(clientEmail)) {
        try {
          await emailjs.send(serviceId, autoresponseTemplateId, {
            name:  formData.name,
            title: formData.service,
            email: clientEmail,
          }, publicKey);
        } catch (_) {}
      }

      setFormData({ name: '', email: '', service: '', event_date: '', message: '' });
      router.push('/grazie');
    } catch (err) {
      console.error('Email send error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const reveal = (delay = 0) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'none' : 'translateY(26px)',
    transition: `opacity 0.9s ${delay}s var(--ease-out, cubic-bezier(.16,1,.3,1)), transform 0.9s ${delay}s var(--ease-out, cubic-bezier(.16,1,.3,1))`,
  });

  return (
    <section id="contatti" className="section contact" ref={ref}>
      <div className="contact__band">
        <div className="shell">
          <p className="contact__band-text">
            Hai un evento in programma?{' '}
            <em>Scrivici</em> — risposta entro 24h.
          </p>
        </div>
      </div>
      <div className="shell">
        <div className="contact__grid">

          {/* Left — info */}
          <div className="contact__info" style={reveal(0)}>
            <p className="section__eyebrow">
              <span className="eyebrow-num">03</span> Contatti
            </p>
            <h2 className="section__title">
              Raccontaci <em>l&apos;evento</em>.
            </h2>
            <p className="section__lead">
              Un sopralluogo tecnico, un preventivo chiaro, un solo referente dall&apos;allestimento al breakdown.
              Rispondiamo entro 24 ore.
            </p>

            <div className="contact__lines">
              {contactLines.map(({ k, v, href }) =>
                href ? (
                  <a
                    key={k}
                    className="cline cline--link"
                    href={href}
                    target={/^https?:\/\//.test(href) ? '_blank' : undefined}
                    rel={/^https?:\/\//.test(href) ? 'noopener noreferrer' : undefined}
                  >
                    <span className="cline__k">{k}</span>
                    <span className="cline__v">{v}</span>
                    <span className="cline__arr" aria-hidden="true">→</span>
                  </a>
                ) : (
                  <div key={k} className="cline">
                    <span className="cline__k">{k}</span>
                    <span className="cline__v">{v}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Right — form card */}
          <div className="contact__card" style={reveal(0.1)}>
          <form
            id="contact-form"
            className="contact__form"
            ref={formRef}
            onSubmit={handleSubmit}
          >
            {submitStatus === 'error' && (
              <motion.div className="form-message error" role="alert" aria-live="polite" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                ✗ Errore nell&apos;invio. Riprova o contattaci direttamente.
              </motion.div>
            )}

            <div className="field-row">
              <div className="field">
                <label htmlFor="ct-name">
                  <span className="fnum">01</span>Nome
                </label>
                <input
                  id="ct-name"
                  name="name"
                  type="text"
                  placeholder="Mario Rossi"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="field">
                <label htmlFor="ct-email">
                  <span className="fnum">02</span>Email
                </label>
                <input
                  id="ct-email"
                  name="email"
                  type="email"
                  placeholder="info@azienda.it"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="ct-service">
                <span className="fnum">03</span>Tipo di evento
              </label>
              <CustomSelect
                name="service"
                value={formData.service}
                onChange={handleChange}
                placeholder="Seleziona un tipo…"
              />
            </div>

            <div className="field">
              <label htmlFor="ct-event-date">
                <span className="fnum">04</span>Data dell&apos;evento
              </label>
              <input
                id="ct-event-date"
                name="event_date"
                type="text"
                placeholder="Es: 15 marzo 2025"
                value={formData.event_date}
                onChange={handleChange}
                autoComplete="off"
              />
            </div>

            <div className="field">
              <label htmlFor="ct-message">
                <span className="fnum">05</span>Messaggio
              </label>
              <textarea
                id="ct-message"
                name="message"
                placeholder="Date, location e cosa hai in mente…"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
              />
            </div>

            <div className="contact__submit">
              <button
                className="contact__btn"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Invio in corso…' : 'Invia richiesta'}
                {!isSubmitting && <span className="cta-arr">→</span>}
              </button>
              <span className="contact__note">
                Risposta entro 24 ore · Sopralluogo tecnico gratuito
              </span>
            </div>
          </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
