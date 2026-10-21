import Head from 'next/head';
import Footer from '../components/Footer';

export default function TerminiPage() {
  return (
    <>
      <Head>
        <title>Termini di servizio — GD Events</title>
        <meta name="description" content="Termini e condizioni di servizio di GD Events, service tecnico audio video luci per eventi." />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <div className="legal-page">
        <div className="shell">
          <article className="legal-content">
            <h1>Termini di servizio</h1>
            <p className="legal-updated">Ultimo aggiornamento: ottobre 2026</p>

            <p>
              I presenti termini regolano l&apos;uso del sito <strong>www.gd-events.it</strong> e
              il rapporto tra <strong>GD Events</strong> (P.IVA 07404250966, Settimo Milanese MI)
              e i visitatori o clienti.
            </p>

            <h2>1. Servizi offerti</h2>
            <p>
              GD Events fornisce servizi tecnici audio, video e luci (AVL) per eventi live:
              convention, concerti, fiere, illuminazione architetturale e produzione eventi.
              I preventivi sono personalizzati e non vincolanti fino alla firma del contratto.
            </p>

            <h2>2. Proprietà intellettuale</h2>
            <p>
              Tutti i contenuti del sito (testi, immagini, loghi, video) sono di proprietà di
              GD Events o dei rispettivi titolari. È vietata la riproduzione, distribuzione o
              utilizzo commerciale senza autorizzazione scritta.
            </p>

            <h2>3. Responsabilità</h2>
            <p>
              Le informazioni presenti sul sito hanno scopo puramente informativo. GD Events non
              garantisce che il sito sia privo di errori o disponibile in modo ininterrotto.
              Per i contratti di servizio si applicano i termini specifici concordati per iscritto.
            </p>

            <h2>4. Link esterni</h2>
            <p>
              Il sito può contenere link a siti di terze parti. GD Events non è responsabile del
              contenuto o delle pratiche privacy di questi siti.
            </p>

            <h2>5. Legge applicabile</h2>
            <p>
              I presenti termini sono regolati dalla legge italiana. Per qualsiasi controversia
              è competente il Tribunale di Milano.
            </p>

            <h2>6. Contatti</h2>
            <p>
              Per qualsiasi domanda sui presenti termini scrivi a{' '}
              <a href="mailto:info@gd-events.it">info@gd-events.it</a>.
            </p>
          </article>
        </div>
      </div>

      <Footer />
    </>
  );
}
