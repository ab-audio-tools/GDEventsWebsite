/**
 * Contact.jsx — Sezione contatti e form preventivo
 * Mantiene l'integrazione EmailJS.
 * Campi: nome, email, tipo di evento (testo), messaggio.
 */
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import emailjs from '@emailjs/browser';
import { DURATION, EASE } from '../lib/motion';

const contactLines = [
  { k: 'Telefono', v: '+39 02 49452872', href: 'tel:+390249452872' },
  { k: 'Email',    v: 'info@gd-events.it', href: 'mailto:info@gd-events.it' },
  { k: 'Sede',     v: 'Via Galvani 36, Settimo Milanese (MI)', href: 'https://maps.google.com/?q=Via+Galvani+36,+Settimo+Milanese,+MI' },
  { k: 'Area',     v: 'Lombardia · Nord Italia · CH · FR', href: null },
];

const Contact = () => {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const [formData, setFormData] = useState({
    name:        '',
    email:       '',
    service:     '',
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
        data_evento: formData.service,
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

      setFormData({ name: '', email: '', service: '', message: '' });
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
              {contactLines.map(({ k, v, href }) => (
                <div key={k} className="cline">
                  <span className="cline__k">{k}</span>
                  {href
                    ? <a className="cline__v" href={href}>{v}</a>
                    : <span className="cline__v">{v}</span>
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <form
            id="contact-form"
            className="contact__form"
            ref={formRef}
            onSubmit={handleSubmit}
            style={reveal(0.1)}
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
              <input
                id="ct-service"
                name="service"
                type="text"
                placeholder="Convention · 400 persone · Milano"
                value={formData.service}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="ct-message">
                <span className="fnum">04</span>Messaggio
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
    </section>
  );
};

export default Contact;
