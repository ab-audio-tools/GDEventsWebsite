import Head from 'next/head';
import { useRouter } from 'next/router';

export default function GraziePage() {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>Richiesta inviata — GD Events</title>
        <meta name="description" content="Grazie per aver contattato GD Events. Risponderemo entro 24 ore." />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="not-found-content">
        <p className="not-found-code" style={{ color: 'var(--gde-accent, #7546E8)' }}>✓</p>
        <h1>Richiesta inviata.</h1>
        <p className="not-found-sub">
          Ti risponderemo entro 24 ore. Nel frattempo puoi chiamarci al{' '}
          <a href="tel:+390249452872" style={{ color: 'var(--gde-accent, #7546E8)' }}>
            +39 02 49452872
          </a>.
        </p>
        <div className="not-found-actions">
          <button className="cta-button" onClick={() => router.push('/')}>
            Torna alla Home
          </button>
        </div>
      </div>
    </>
  );
}
