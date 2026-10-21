import Head from 'next/head';
import Footer from '../components/Footer';

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>Informativa sulla privacy — GD Events</title>
        <meta name="description" content="Informativa sul trattamento dei dati personali di GD Events ai sensi del Regolamento UE 2016/679 (GDPR)." />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <div className="legal-page">
        <div className="shell">
          <article className="legal-content">
            <h1>Informativa sulla privacy</h1>
            <p className="legal-updated">Ultimo aggiornamento: ottobre 2026</p>

            <p>
              La presente informativa è resa ai sensi dell&apos;art. 13 del Regolamento UE 2016/679
              (GDPR) agli utenti che visitano il sito <strong>www.gd-events.it</strong> o compilano
              il modulo di contatto.
            </p>

            <h2>1. Titolare del trattamento</h2>
            <p>
              <strong>GD Events</strong><br />
              P.IVA 07404250966 · REA MI-2020597<br />
              Settimo Milanese (MI)<br />
              Email: <a href="mailto:info@gd-events.it">info@gd-events.it</a><br />
              Telefono: <a href="tel:+390249452872">+39 02 49452872</a>
            </p>

            <h2>2. Dati trattati e finalità</h2>

            <h3>2.1 Navigazione del sito</h3>
            <p>
              I sistemi informatici del sito acquisiscono in modo automatico dati tecnici di
              navigazione (indirizzo IP, tipo di browser, pagine visitate, orari di accesso).
              Questi dati sono usati esclusivamente per finalità tecniche e di sicurezza e non
              vengono conservati oltre il tempo strettamente necessario.
            </p>

            <h3>2.2 Modulo di contatto</h3>
            <p>
              Compilando il form preventivo fornisci volontariamente: nome, indirizzo email, tipo
              di evento e messaggio. Questi dati vengono usati per rispondere alla tua richiesta e,
              ove necessario, per gestire il rapporto contrattuale.
            </p>
            <ul>
              <li><strong>Base giuridica:</strong> esecuzione di misure precontrattuali (art. 6(1)(b) GDPR)</li>
              <li><strong>Conservazione:</strong> fino a esaurimento della richiesta o, in caso di contratto, per il periodo di legge (10 anni)</li>
              <li><strong>Fornitore tecnico:</strong> EmailJS Inc. (invio email automatico) — DPA disponibile su emailjs.com</li>
            </ul>

            <h3>2.3 Cookie analitici (Google Analytics 4)</h3>
            <p>
              Con il tuo consenso utilizziamo Google Analytics 4 (GA4) per raccogliere dati
              statistici anonimi sulla navigazione (pagine visitate, durata delle sessioni, area
              geografica approssimativa). L&apos;IP viene anonimizzato.
            </p>
            <ul>
              <li><strong>Base giuridica:</strong> consenso (art. 6(1)(a) GDPR)</li>
              <li><strong>Fornitore:</strong> Google Ireland Ltd., Gordon House, Barrow Street, Dublin 4, Irlanda</li>
              <li><strong>Trasferimento extra-UE:</strong> Google aderisce al Data Privacy Framework EU-USA</li>
              <li><strong>Conservazione:</strong> 14 mesi (impostazione predefinita GA4)</li>
              <li><strong>Revoca:</strong> puoi revocare il consenso in qualsiasi momento tramite il banner cookie</li>
            </ul>

            <h2>3. Cookie tecnici</h2>
            <p>
              Il sito utilizza cookie tecnici strettamente necessari al funzionamento (es. ricordo
              della scelta cookie). Questi non richiedono consenso ai sensi del Provvedimento
              GARANTE dell&apos;8 ottobre 2014 e delle Linee guida sui cookie del 10 giugno 2021.
            </p>

            <h2>4. Comunicazione e diffusione dei dati</h2>
            <p>
              I tuoi dati non vengono venduti né ceduti a terzi per finalità di marketing. Sono
              accessibili ai soli fornitori tecnici citati (EmailJS, Google), vincolati da accordi
              di trattamento dati conforme al GDPR.
            </p>

            <h2>5. Diritti dell&apos;interessato</h2>
            <p>
              Ai sensi degli artt. 15–22 GDPR hai diritto di:
            </p>
            <ul>
              <li>accedere ai tuoi dati personali</li>
              <li>rettificarli o aggiornarli</li>
              <li>ottenerne la cancellazione («diritto all&apos;oblio»)</li>
              <li>limitarne il trattamento</li>
              <li>opporti al trattamento</li>
              <li>ricevere i dati in formato portabile</li>
              <li>revocare il consenso in qualsiasi momento (senza pregiudicare la liceità del trattamento precedente)</li>
            </ul>
            <p>
              Per esercitare i tuoi diritti scrivi a{' '}
              <a href="mailto:info@gd-events.it">info@gd-events.it</a>.
              Risponderemo entro 30 giorni.
            </p>

            <h2>6. Reclamo al GARANTE</h2>
            <p>
              Hai il diritto di proporre reclamo all&apos;Autorità Garante per la protezione dei dati
              personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>).
            </p>

            <h2>7. Modifiche</h2>
            <p>
              Il Titolare si riserva di aggiornare questa informativa. La data in cima indica
              l&apos;ultima revisione. L&apos;uso continuato del sito dopo la pubblicazione di modifiche
              costituisce accettazione delle stesse.
            </p>
          </article>
        </div>
      </div>

      <Footer />
    </>
  );
}
