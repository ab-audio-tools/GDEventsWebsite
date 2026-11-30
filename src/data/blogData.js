/**
 * blogData.js
 * -----------------------------------------------
 * Scopo: sorgente dati per gli articoli del blog.
 *        Esporta defaultArticles (hardcodati) e funzioni CRUD
 *        legacy che usano localStorage (residuo del sistema admin rimosso).
 * Dipendenze: localStorage (solo client-side, con guard try/catch)
 * Esporta: defaultArticles, getBlogArticles, getBlogArticleBySlug,
 *          saveBlogArticles, addBlogArticle, updateBlogArticle,
 *          deleteBlogArticle, authenticateAdmin
 *
 * Architettura:
 *   - defaultArticles: array statico dei 3 articoli ufficiali,
 *     usato direttamente da pages/blog/[slug].jsx via getStaticPaths.
 *     È l'unico approccio compatibile con output:'export' (SSG puro).
 *
 *   - getBlogArticles/CRUD/authenticateAdmin: logica localStorage
 *     del pannello admin rimosso. Mantenuta per non rompere import
 *     eventuali, ma non più usata in produzione. In un sito statico
 *     gli articoli creati via localStorage sarebbero visibili solo
 *     nel browser dell'autore, non agli altri visitatori.
 *
 * NOTA: se in futuro si vuole un CMS, sostituire defaultArticles
 *       con chiamate a un headless CMS (Contentful, Sanity, ecc.)
 *       e rigenerare il sito via CI/CD a ogni nuovo articolo.
 */

// Keys localStorage (riservato per futuro pannello CMS)
const STORAGE_KEY = 'gdevents_blog_articles';

/**
 * defaultArticles
 * Articoli del blog hardcodati — sorgente per getStaticPaths/getStaticProps.
 * Struttura di ogni articolo: id, slug, title, date, tag, excerpt,
 * image (path /images/ o URL), content (HTML string).
 */
export const defaultArticles = [
  {
    id: '1',
    slug: 'scegliere-impianto-audio-evento-aziendale',
    title: 'Come scegliere l\'impianto audio perfetto per un evento aziendale',
    date: '2026-02-05',
    dateModified: '2026-05-10',
    tag: 'Audio',
    excerpt:
      'Line array o diffusori compatti? Ecco i criteri tecnici per garantire copertura uniforme e chiarezza del parlato.',
    content: `
      <a class="blog-cta" href="/servizi/eventi-aziendali/">Scopri il service per eventi aziendali →</a>

      <h2>L'audio è il 50% del successo di un evento</h2>
      <p>Quando organizzi una convention, un meeting o una presentazione aziendale, puoi avere le slide più belle del mondo e i contenuti più interessanti: se il pubblico non sente bene, l'evento fallisce. L'audio non è un dettaglio tecnico, è la spina dorsale della comunicazione.</p>
      
      <p>Eppure spesso ci si accorge del problema solo in fase di allestimento, quando è troppo tardi per cambiare strategia. In questo articolo ti spieghiamo come scegliere l\'impianto audio giusto <strong>prima</strong> di arrivare in sala, analizzando i parametri che fanno davvero la differenza.</p>

      <h2>Line array o diffusori compatti: quale scegliere?</h2>
      
      <h3>Line array: per grandi spazi e pubblico esteso</h3>
      <p>Un sistema line array è composto da più cabinet allineati verticalmente, progettati per coprire lunghe distanze mantenendo un volume uniforme. È la scelta ideale quando:</p>
      <ul>
        <li>La sala supera i 200 posti a sedere</li>
        <li>La profondità della platea è maggiore di 20 metri</li>
        <li>Serve un controllo preciso della direttività sonora</li>
        <li>L'acustica della location presenta criticità (riverberazione eccessiva, soffitti alti)</li>
      </ul>
      
      <p><strong>Vantaggio principale:</strong> copertura omogenea anche nelle file posteriori, senza aumentare il volume nelle prime file. Questo si traduce in maggiore intelligibilità del parlato e meno affaticamento per chi ascolta.</p>

      <h3>Diffusori compatti: per meeting e sale riunioni</h3>
      <p>Sistemi point-source o compatti sono perfetti per eventi più contenuti:</p>
      <ul>
        <li>Sale fino a 150 persone</li>
        <li>Presentazioni con un solo speaker o panel ridotto</li>
        <li>Budget più contenuti</li>
        <li>Setup e smontaggio rapidi</li>
      </ul>
      
      <p><strong>Vantaggio principale:</strong> installazione veloce, minor ingombro scenico, ottimo rapporto qualità/prezzo per eventi brevi.</p>

      <h2>I 5 parametri tecnici da valutare</h2>
      
      <h3>1. Dimensioni e acustica dello spazio</h3>
      <p>Non basta conoscere il numero di posti: serve una planimetria della sala con altezza del soffitto, materiali delle pareti, presenza di tendaggi o superfici riflettenti. Un auditorium rivestito in legno ha un comportamento acustico completamente diverso da una sala congressi con moquette e pannelli fonoassorbenti.</p>
      
      <h3>2. Numero e disposizione dei partecipanti</h3>
      <p>Un pubblico distribuito a platea richiede un'altra strategia rispetto a un setup con tavoli rotondi o disposizione a ferro di cavallo. La distanza tra diffusori e ascoltatori determina la pressione sonora necessaria e il tipo di processamento del segnale.</p>

      <h3>3. Tipologia di contenuti audio</h3>
      <p>Un discorso istituzionale ha bisogno di chiarezza sulle medie frequenze. Una presentazione con video e musica richiede un sistema full-range con subwoofer. Un panel con microfoni wireless necessita di un mixer digitale con gestione anti-feedback avanzata.</p>

      <h3>4. Durata e formato dell'evento</h3>
      <p>Un evento di più giorni richiede affidabilità e ridondanza dei componenti. Un singolo intervento può permettersi un setup più leggero. La presenza di traduzione simultanea implica un impianto completamente diverso.</p>

      <h3>5. Budget disponibile</h3>
      <p>Un impianto audio professionale per una convention di 500 persone può costare da 3.000 a 15.000 euro, in base a tecnologia, durata del noleggio e complessità del servizio. Il budget va definito in fase di progettazione, non il giorno prima dell'evento.</p>

      <h2>Errori da evitare nella scelta dell'impianto</h2>
      
      <h3>Sottovalutare il sopralluogo tecnico</h3>
      <p>Affidarsi a planimetrie generiche o foto della sala può portare a scelte sbagliate. Un sopralluogo tecnico con misurazioni acustiche permette di prevedere problemi e progettare il sistema in modo accurato.</p>

      <h3>Scegliere solo in base al prezzo</h3>
      <p>Un sistema economico può sembrare conveniente, ma se non copre l'intera sala o genera feedback continui, l'evento viene percepito come di bassa qualità. Il pubblico non perdona l'audio scadente.</p>

      <h3>Non considerare il backup</h3>
      <p>Cosa succede se un diffusore si guasta a metà evento? Sistemi professionali includono sempre componenti di riserva e percorsi audio ridondanti. È la differenza tra un fornitore serio e un improvvisato.</p>

      <h2>Il valore di affidarsi a professionisti</h2>
      <p>Scegliere l'impianto audio giusto non significa solo guardare le schede tecniche: serve esperienza sul campo, conoscenza delle location, capacità di prevedere i problemi e risolverli in tempo reale.</p>
      
      <p>Un service audio professionale non si limita a "portare le casse": progetta il sistema, lo installa, lo calibra in base all'acustica reale della sala, gestisce la regia durante l'evento e risolve eventuali criticità senza che il pubblico se ne accorga.</p>

      <p><strong>Risultato:</strong> un evento dove ogni parola è chiara, ogni intervento è valorizzato e il pubblico è concentrato sui contenuti, non sui problemi tecnici.</p>

      <h2>Vuoi un preventivo personalizzato?</h2>
      <p>Contattaci per un sopralluogo tecnico gratuito. Analizziamo la tua location, capiamo gli obiettivi dell'evento e ti proponiamo la soluzione audio più adatta al tuo budget.</p>

      <a class="blog-cta" href="/servizi/convention/">Richiedi un preventivo per la tua convention →</a>

    `,
    image: '/images/blog-audio-mixer.webp',
  },
  {
    id: '2',
    slug: 'luci-architetturali-errori-comuni',
    title: 'Luci architetturali: tre errori che fanno perdere valore a una facciata',
    date: '2026-01-28',
    dateModified: '2026-05-03',
    tag: 'Lighting',
    excerpt:
      'Dall\'angolo di proiezione alla temperatura colore: le scelte che trasformano un edificio in un\'icona notturna.',
    content: `
      <a class="blog-cta" href="/servizi/illuminazione-architetturale/">Scopri i nostri progetti di illuminazione →</a>

      <h2>Un edificio illuminato male è invisibile</h2>
      <p>L'illuminazione architettonica non è solo una questione estetica: è un investimento che valorizza patrimoni immobiliari, attira visitatori, racconta la storia di un luogo. Un palazzo storico, un hotel, un museo o una sede aziendale illuminati nel modo giusto diventano punti di riferimento urbani, aumentano la percezione di qualità e si distinguono dalla concorrenza.</p>
      
      <p>Eppure basta un errore di progettazione per vanificare tutto: angoli di proiezione sbagliati, temperature colore inadeguate, scenari statici che diventano invisibili dopo pochi mesi. In questo articolo analizziamo i tre errori più comuni e come evitarli.</p>

      <h2>Errore 1: Angolo di proiezione sbagliato</h2>
      
      <h3>Il problema</h3>
      <p>Proiettare la luce dal basso verso l'alto senza analizzare la geometria dell'edificio porta a due conseguenze:</p>
      <ul>
        <li><strong>Ombre innaturali:</strong> elementi architettonici come cornici, balconi o lesene creano ombre dure che frammentano la facciata invece di valorizzarla</li>
        <li><strong>Perdita di dettaglio:</strong> zone importanti restano in ombra, mentre altre vengono sovraesposte</li>
        <li><strong>Effetto "fantasma":</strong> su edifici storici con statue o decorazioni, una luce dal basso crea un effetto inquietante invece che elegante</li>
      </ul>

      <h3>La soluzione</h3>
      <p>Ogni facciata richiede un <strong>studio illuminotecnico dedicato</strong>:</p>
      <ul>
        <li>Analisi della geometria architettonica con rilievi fotogrammetrici</li>
        <li>Identificazione degli elementi da valorizzare (finestre, portali, materiali)</li>
        <li>Scelta di ottiche asimmetriche per evitare dispersione luminosa</li>
        <li>Posizionamento strategico dei proiettori con angoli calibrati</li>
      </ul>
      
      <p><strong>Esempio pratico:</strong> su una facciata neoclassica con colonne e timpano, serve un mix di luce radente per le colonne (esalta il volume) e luce diretta per il timpano (evidenzia i rilievi). Un unico angolo non basta.</p>

      <h2>Errore 2: Temperatura colore inadeguata</h2>
      
      <h3>Il problema</h3>
      <p>La scelta della temperatura colore (misurata in Kelvin) influenza drasticamente la percezione dei materiali:</p>
      <ul>
        <li><strong>Luce fredda (5000-6000K) su pietra calda:</strong> snatura il colore naturale del materiale, facendolo sembrare grigio o artificiale</li>
        <li><strong>Luce calda (2700-3000K) su materiali moderni:</strong> su vetro e acciaio può risultare obsoleta e poco contemporanea</li>
        <li><strong>Temperatura non uniforme:</strong> mix di LED con tonalità diverse creano macchie cromatiche antiestetiche</li>
      </ul>

      <h3>La soluzione</h3>
      <p>Serve un <strong>equilibrio tra fedeltà cromatica e atmosfera</strong>:</p>
      <ul>
        <li>Test su campione di materiale prima dell'installazione definitiva</li>
        <li>LED con CRI (Color Rendering Index) superiore a 90 per rispettare i colori originali</li>
        <li>Temperatura colore variabile su controller DMX per scenari diversi</li>
        <li>Uniformità cromatica certificata tra tutti i proiettori</li>
      </ul>
      
      <p><strong>Caso pratico:</strong> per un edificio in mattone rosso storico, una temperatura di 3000K esalta le tonalità naturali senza snaturarle. Per una facciata in vetro contemporanea, 4000K mantiene la modernità del progetto.</p>

      <h2>Errore 3: Assenza di scenari dinamici</h2>
      
      <h3>Il problema</h3>
      <p>Un'illuminazione statica, sempre uguale, diventa invisibile nel giro di poche settimane. Il cervello umano si abitua agli stimoli costanti e smette di notarli. Risultato: l'investimento perde efficacia rapidamente.</p>
      
      <p>Inoltre, un'unica scena non può adattarsi a:</p>
      <ul>
        <li>Eventi speciali (festività, manifestazioni, celebrazioni)</li>
        <li>Cambio di stagione (inverno/estate, alba diversa)</li>
        <li>Branding temporaneo (campagne promozionali, sponsor)</li>
      </ul>

      <h3>La soluzione</h3>
      <p>Progettare un <strong>sistema di controllo dinamico programmabile</strong>:</p>
      <ul>
        <li>Controller DMX con scenari preimpostati gestibili da remoto</li>
        <li>Transizioni graduali tra scenari (fade in/out programmati)</li>
        <li>RGB per eventi speciali senza modificare l'impianto</li>
        <li>Timer astronomico per accensione/spegnimento automatico</li>
        <li>Integrazione con sistemi domotici esistenti</li>
      </ul>
      
      <p><strong>Vantaggi:</strong> mantieni alta l'attenzione, comunichi messaggi diversi in momenti diversi, massimizzi il ritorno dell'investimento nel tempo.</p>

      <h2>Consumi, manutenzione e ROI</h2>
      
      <h3>Tecnologia LED: investimento che si ripaga</h3>
      <p>I LED per illuminazione architettonica hanno costi iniziali più alti rispetto a tecnologie obsolete, ma:</p>
      <ul>
        <li><strong>Durata:</strong> 50.000+ ore di vita utile (oltre 10 anni di funzionamento notturno)</li>
        <li><strong>Consumi:</strong> fino al 70% in meno rispetto a lampade alogene o ioduri metallici</li>
        <li><strong>Manutenzione:</strong> nessuna sostituzione lampade, costi operativi quasi nulli</li>
        <li><strong>Impatto ambientale:</strong> nessun inquinamento luminoso verso il cielo se progettati bene</li>
      </ul>

      <h3>Calcolo del ritorno dell'investimento</h3>
      <p>Per un palazzo storico con 20 proiettori LED da 50W (1000W totali):</p>
      <ul>
        <li>Consumo annuo: circa 3.650 kWh (10 ore/notte x 365 giorni)</li>
        <li>Costo energia: circa 730€/anno a 0,20€/kWh</li>
        <li>Risparmio vs tecnologia tradizionale: oltre 2.000€/anno</li>
        <li>Ammortamento impianto LED in 3-4 anni</li>
      </ul>

      <h2>Chi dovrebbe investire in illuminazione architettonica?</h2>
      <ul>
        <li><strong>Enti pubblici:</strong> valorizzazione patrimonio artistico, attrattività turistica</li>
        <li><strong>Hotel e hospitality:</strong> visibilità notturna, immagine premium, identità riconoscibile</li>
        <li><strong>Retail e catene commerciali:</strong> brand visibility, aumento del traffico pedonale</li>
        <li><strong>Aziende e sedi corporate:</strong> comunicazione valori, modernità, sostenibilità</li>
        <li><strong>Residenze di prestigio:</strong> valorizzazione immobiliare, sicurezza percepita</li>
      </ul>

      <h2>Il nostro approccio alla progettazione</h2>
      <p>Ogni progetto di illuminazione architettonica parte da un sopralluogo notturno e diurno per comprendere:</p>
      <ul>
        <li>Contesto urbano e illuminazione circostante</li>
        <li>Materiali e stato di conservazione dell'edificio</li>
        <li>Punti di alimentazione elettrica disponibili</li>
        <li>Vincoli architettonici o paesaggistici</li>
        <li>Obiettivi comunicativi e budget disponibile</li>
      </ul>
      
      <p>Solo dopo questa fase proponiamo un progetto illuminotecnico con render fotorealistici, calcoli di consumo e piano di manutenzione pluriennale.</p>

      <h2>Trasforma il tuo edificio in un'icona</h2>
      <p>Contattaci per un sopralluogo tecnico e una proposta progettuale. Ti mostriamo come valorizzare la tua facciata con un investimento sostenibile e misurabile.</p>

      <a class="blog-cta" href="/servizi/illuminazione-architetturale/">Richiedi un sopralluogo tecnico gratuito →</a>

    `,
    image: '/images/blog-luci-architetturali.webp',
  },
  {
    id: '3',
    slug: 'regia-evento-referente-unico',
    title: 'Regia evento: perché un solo referente tecnico fa la differenza',
    date: '2026-01-15',
    dateModified: '2026-04-28',
    tag: 'Produzione',
    excerpt:
      'Coordinare audio, luci, video e tempistiche riduce costi e imprevisti. Ecco come impostare la regia.',
    content: `
      <a class="blog-cta" href="/servizi/produzione-eventi/">Scopri il servizio di produzione eventi →</a>

      <h2>Il problema degli eventi frammentati</h2>
      <p>Immagina questa scena: sei alla regia del tuo evento aziendale. Il fornitore audio dice che i microfoni sono pronti, ma il tecnico luci sta ancora programmando le scene. Il videomaker aspetta il via per lanciare il loop sugli schermi, ma manca il segnale dal computer. Lo scenografo chiede di spostare un diffusore perché copre un elemento decorativo. Il cliente chiede quando si parte.</p>
      
      <p><strong>Risultato:</strong> 40 minuti di ritardo, nervosismo generale, pubblico che aspetta in sala. L'evento parte male e recuperare è difficile.</p>

      <p>Questo accade quando ogni fornitore lavora in autonomia, senza una regia tecnica unica che coordini tempi, spazi e priorità. In questo articolo ti spieghiamo perché un referente tecnico unico è la chiave per eventi fluidi e professionali.</p>

      <h2>Cos'è un referente tecnico unico (e cosa NON è)</h2>
      
      <h3>Non è un semplice coordinatore</h3>
      <p>Un referente tecnico non si limita a smistare telefonate tra fornitori. È un professionista con competenze trasversali su <strong>audio, luci, video, scenografia e timing</strong>, che progetta l'evento nella sua interezza e ne gestisce la regia operativa.</p>

      <h3>È un direttore tecnico di scena</h3>
      <p>Le sue responsabilità includono:</p>
      <ul>
        <li>Sopralluogo tecnico e planimetria impianti</li>
        <li>Coordinamento fornitori e maestranze</li>
        <li>Timeline allestimento e prove tecniche</li>
        <li>Gestione scaletta e tempistiche live</li>
        <li>Problem solving in tempo reale</li>
        <li>Interfaccia unica con il cliente</li>
      </ul>

      <h2>I vantaggi di avere un unico interlocutore tecnico</h2>
      
      <h3>1. Riduzione drastica dei tempi morti</h3>
      <p>Quando ogni fornitore lavora in autonomia, si creano inevitabili sovrapposizioni e attese:</p>
      <ul>
        <li>Il tecnico audio deve aspettare che le luci finiscano per testare i microfoni</li>
        <li>Il videomaker non può cablare gli schermi perché l'area è occupata dagli scenografi</li>
        <li>Le prove con i relatori slittano perché manca il coordinamento tra regia audio e video</li>
      </ul>
      
      <p><strong>Con una regia unica:</strong> tutte le attività vengono sequenziate in modo efficiente. Ogni fornitore sa esattamente quando e dove intervenire. L'allestimento che richiederebbe 8 ore viene completato in 5.</p>

      <h3>2. Comunicazione più efficace</h3>
      <p>Invece di gestire 5-6 interlocutori diversi (audio, luci, video, scenografia, hostess, catering), il cliente parla con <strong>una sola persona</strong> che coordina tutto il resto. Questo significa:</p>
      <ul>
        <li>Meno riunioni di allineamento</li>
        <li>Decisioni più rapide</li>
        <li>Nessun fraintendimento tra fornitori</li>
        <li>Un unico preventivo integrato</li>
      </ul>

      <h3>3. Gestione ottimizzata del budget</h3>
      <p>Un referente tecnico unico può:</p>
      <ul>
        <li>Evitare duplicazioni di attrezzature (es. due fornitori che portano mixer diversi)</li>
        <li>Ottimizzare i noleggi in base alle reali necessità</li>
        <li>Negoziare pacchetti integrati più convenienti</li>
        <li>Proporre alternative tecniche che riducono i costi senza compromettere la qualità</li>
      </ul>
      
      <p><strong>Esempio concreto:</strong> invece di noleggiare tre set di casse separate (una per l'audio speech, una per il video, una per la musica), un'unica regia integrata progetta un sistema audio coerente che serve tutti gli usi, riducendo i costi del 30-40%.</p>

      <h3>4. Risoluzione rapida degli imprevisti</h3>
      <p>Durante un evento possono succedere mille cose:</p>
      <ul>
        <li>Un microfono si guasta a metà presentazione</li>
        <li>Il video promozionale ha un codec incompatibile</li>
        <li>Un relatore arriva in ritardo e la scaletta va modificata</li>
        <li>La luce del sole entra in sala e rende illeggibili gli schermi</li>
      </ul>
      
      <p><strong>Con fornitori separati:</strong> ognuno aspetta che l'altro risolva il suo pezzo, i tempi si allungano, il cliente va nel panico.</p>
      
      <p><strong>Con regia unica:</strong> il referente tecnico identifica subito il problema, coordina la soluzione (es. cambia microfono, ricodifica il video, riorganizza le luci) e informa il cliente una sola volta, quando è già risolto.</p>

      <h2>Come scegliere il referente tecnico giusto</h2>
      
      <h3>Competenze tecniche trasversali</h3>
      <p>Non basta essere bravi con l'audio o con le luci. Serve esperienza su:</p>
      <ul>
        <li><strong>Audio:</strong> microfonia, mixer digitali, sistemi conference, traduzione simultanea</li>
        <li><strong>Luci:</strong> illuminazione scenica, architetturale, gobos, LED wall</li>
        <li><strong>Video:</strong> regia live, streaming, proiezioni multi-schermo, grafica real-time</li>
        <li><strong>Scenografia:</strong> allestimenti, carpenteria, sicurezza strutturale</li>
      </ul>

      <h3>Esperienza su eventi simili</h3>
      <p>Un referente che ha gestito 50 convention sa esattamente cosa può andare storto e come prevenirlo. Cerca professionisti con:</p>
      <ul>
        <li>Portfolio documentato di eventi nella tua categoria</li>
        <li>Referenze verificabili di clienti precedenti</li>
        <li>Team tecnico stabile (non improvvisato evento per evento)</li>
      </ul>

      <h3>Capacità di leadership</h3>
      <p>Coordinare 10-15 tecnici richiede autorevolezza e chiarezza. Il referente deve saper:</p>
      <ul>
        <li>Prendere decisioni rapide sotto pressione</li>
        <li>Gestire conflitti tra fornitori</li>
        <li>Comunicare con il cliente in modo trasparente</li>
        <li>Anticipare i problemi prima che diventino critici</li>
      </ul>

      <h2>Il processo di lavoro di una regia tecnica efficace</h2>
      
      <h3>Fase 1: Briefing e sopralluogo (4-8 settimane prima)</h3>
      <p>Il referente tecnico incontra il cliente, comprende gli obiettivi, visita la location e redige:</p>
      <ul>
        <li>Planimetria tecnica con posizionamento impianti</li>
        <li>Timeline dettagliata di allestimento e smontaggio</li>
        <li>Elenco attrezzature necessarie</li>
        <li>Preventivo integrato con tutte le voci tecniche</li>
      </ul>

      <h3>Fase 2: Coordinamento fornitori (2-4 settimane prima)</h3>
      <p>Vengono coinvolti i fornitori specializzati (se necessari) e definiti:</p>
      <ul>
        <li>Ordini di servizio per ogni fornitore</li>
        <li>Orari di accesso in location</li>
        <li>Responsabilità specifiche e punti di interfaccia</li>
        <li>Materiali condivisi (energia, strutture, cavi)</li>
      </ul>

      <h3>Fase 3: Allestimento e prove (giorno -1 o mattina evento)</h3>
      <p>Il referente coordina:</p>
      <ul>
        <li>Sequenza di montaggio per evitare sovrapposizioni</li>
        <li>Test integrati audio + video + luci</li>
        <li>Prove con relatori e gestione microfoni</li>
        <li>Check finale scaletta e timing</li>
      </ul>

      <h3>Fase 4: Regia live</h3>
      <p>Durante l'evento, il referente:</p>
      <ul>
        <li>Gestisce la scaletta e coordina i cambi scena</li>
        <li>Comunica con tecnici via intercom</li>
        <li>Risolve imprevisti senza coinvolgere il cliente</li>
        <li>Adatta il timing in base all'andamento reale</li>
      </ul>

      <h3>Fase 5: Smontaggio e reportistica</h3>
      <p>Al termine:</p>
      <ul>
        <li>Smontaggio coordinato e rapido</li>
        <li>Restituzione location in condizioni originali</li>
        <li>Report tecnico con eventuali criticità emerse</li>
        <li>Documentazione fotografica/video per archivio cliente</li>
      </ul>

      <h2>Quando NON serve un referente unico</h2>
      <p>Per piccoli eventi semplici (es. presentazione aziendale con 20 persone, solo audio e slide) può bastare un singolo fornitore audio/video. La regia unificata diventa necessaria quando:</p>
      <ul>
        <li>Ci sono 3+ fornitori tecnici coinvolti</li>
        <li>L'evento dura più di 4 ore</li>
        <li>Serve coordinamento con catering, hostess, security</li>
      </ul>

      <h2>Affida il tuo evento a chi sa gestirlo</h2>
      <p>Abbiamo coordinato oltre 300 eventi negli ultimi 5 anni, da convention aziendali a festival musicali. Sappiamo esattamente cosa serve per far funzionare tutto alla perfezione, senza sorprese.</p>
      
      <p>Contattaci per un incontro di consulenza gratuito: analizziamo il tuo evento e ti proponiamo la soluzione tecnica più efficace.</p>

      <a class="blog-cta" href="/servizi/produzione-eventi/">Richiedi una consulenza gratuita →</a>

    `,
    image: '/images/blog-regia-evento.webp',
  },
  {
    id: '4',
    slug: 'service-audio-luci-concerti-live-guida',
    title: 'Service audio e luci per concerti live: cosa chiedere al fornitore (e cosa aspettarsi)',
    date: '2026-11-30',
    dateModified: '2026-11-30',
    tag: 'Concerti',
    excerpt:
      'Line array, monitor, luci motorizzate e video: la guida tecnica per organizzatori di live show, club e festival.',
    content: `
      <a class="blog-cta" href="/servizi/concerti/">Scopri il service per concerti live →</a>

      <h2>Perché il service per un concerto è diverso da qualsiasi altro evento</h2>
      <p>Un concerto non è una convention con musica di sottofondo. È un evento dove l'impianto tecnico è il prodotto stesso — il pubblico non viene per vedere le slide, viene per sentire e vedere lo show. Se l'audio è piatto o le luci sono spente nei momenti chiave, non c'è contenuto che salvi la serata.</p>
      <p>Questo rende la scelta del service tecnico una decisione critica, non accessoria.</p>

      <img class="blog-inline-img" src="/images/concert.webp" alt="Concerto live open air con impianto audio line array e luci motorizzate" loading="lazy" />

      <h2>Il sistema audio di un live show: FOH, monitor e come si dimensiona</h2>

      <h3>FOH e monitor: due sistemi separati</h3>
      <p>Ogni concerto professionale lavora con due impianti audio indipendenti. Il FOH (Front of House) è quello che sente il pubblico: diffusori puntati verso la platea, gestiti dal FOH engineer in consolle. I monitor sono i diffusori sul palco, puntati verso i musicisti: ogni artista sente il mix che vuole nel suo cuneo — spesso completamente diverso da quello in sala.</p>
      <p>Se il fornitore dice che "fa tutto un tecnico solo", è un campanello d'allarme per eventi sopra i 200 posti.</p>

      <h3>Come si dimensiona un line array</h3>
      <p>Un line array non si sceglie a catalogo, si calcola. I parametri sono la capienza della venue, la profondità della platea, l'altezza del soffitto (o cielo aperto) e il tempo di riverberazione. 6 box per lato coprono 300 persone in un club; per un festival da 3.000 servono configurazioni da 12–16 elementi con subwoofer cardioidali.</p>
      <p>Un fornitore serio porta questi calcoli prima dell'evento, non il giorno del soundcheck.</p>

      <h3>Rider tecnico: il documento che determina la qualità del soundcheck</h3>
      <p>Il rider tecnico è il documento che l'artista invia al service settimane prima. Contiene lo schema dei canali audio, la posizione preferita dei monitor, il numero di canali wireless, le specifiche delle console. Chi non lo richiede, o lo ignora, genera attriti con la produzione artistica e ritardi nel soundcheck che non si recuperano.</p>

      <img class="blog-inline-img" src="/images/blog-audio-mixer.webp" alt="Regia audio FOH per concerto live con console digitale" loading="lazy" />

      <h2>Luci per un live show: wash, spot e beam</h2>
      <p>Tre categorie di fixture, tre funzioni distinte:</p>
      <ul>
        <li><strong>Wash:</strong> illuminazione diffusa di palco e artisti, crea l'atmosfera cromatica di base</li>
        <li><strong>Spot:</strong> luce concentrata con ottica precisa, segue il frontman, cambia gobos</li>
        <li><strong>Beam:</strong> fascio stretto ad alto impatto visivo, crea i raggi che escono dalla scena verso il pubblico</li>
      </ul>
      <p>Un live show con solo wash è piatto. Con solo beam è caotico. Il lighting designer li bilancia secondo la struttura musicale.</p>

      <h3>Haze machine: perché si usa</h3>
      <p>L'haze — nebbia leggera e uniforme — rende visibili i fasci di luce in aria. Senza haze, i beam non si vedono e le luci sembrano meno potenti di quello che sono. Va dosato: troppo haze riduce la visibilità e può attivare i rilevatori antincendio nelle venue coperte. Un service esperto coordina con la venue sull'uso degli smoke detector prima dell'evento.</p>

      <h3>Pre-programmato vs live</h3>
      <p>Alcuni lighting designer programmano scene complete legate alla scaletta e le richiamano in sequenza. Altri lavorano a mano in tempo reale. La maggior parte fa un mix: struttura predefinita, interventi live nei momenti chiave. Per tour con scalette fisse si usa il primo approccio; per concerti con setlist variabile, il secondo.</p>

      <img class="blog-inline-img" src="/images/concerti-led-wall.webp" alt="LED wall e luci motorizzate durante un live show" loading="lazy" />

      <h2>Video: quando ha senso un LED wall</h2>

      <h3>IMAG: il live sullo schermo</h3>
      <p>IMAG (Image Magnification) significa mostrare sugli schermi laterali le riprese in tempo reale dei musicisti. Diventa necessario quando il pubblico supera i 500 posti e le file posteriori non vedono il palco da vicino. Richiede almeno due telecamere, uno switcher video e un operatore di regia dedicato.</p>

      <h3>LED wall vs proiezione</h3>
      <p>Nelle venue con luce ambientale alta — outdoor, o serate con ancora luce — la proiezione è impraticabile: le immagini diventano invisibili. Un LED wall con luminosità da 1.000–2.000 nit regge anche in condizioni difficili. Per indoor in oscurità, la proiezione è ancora competitiva sul costo.</p>

      <h2>Logistica: cosa succede prima che il pubblico entri</h2>

      <h3>Load-in e soundcheck: i tempi reali</h3>
      <p>Un concerto medio con line array, luci motorizzate e video richiede 3–4 ore di montaggio strutture e cablaggio, più 1–2 ore di soundcheck artisti. Chi promette di fare tutto in 90 minuti sta tagliando da qualche parte — di solito sulle prove con i musicisti.</p>

      <h3>Stage plot e input list</h3>
      <p>Lo stage plot descrive la posizione di ogni strumento sul palco. L'input list elenca ogni canale audio con il tipo di microfono o DI box necessario. Sono documenti standard che ogni artista o manager fornisce. Se il tuo service non li richiede in anticipo, non sta pianificando.</p>

      <h2>4 segnali che il service che stai considerando non è all'altezza</h2>
      <ul>
        <li>Non richiedono un input list in anticipo — portano quello che hanno e "si adattano"</li>
        <li>Nessun backup console — se la consolle audio si blocca a metà concerto, l'alternativa deve esistere</li>
        <li>Un solo tecnico per audio e luci — praticabile su eventi sotto i 100 posti, problematico sopra</li>
        <li>Nessun sopralluogo — un service serio visita la venue prima del montaggio, anche per un club</li>
      </ul>

      <p>Hai un live in programma? Raccontaci la venue, la capienza e il genere musicale: ti proponiamo l'impianto giusto.</p>

      <a class="blog-cta" href="/servizi/concerti/">Richiedi un preventivo per il tuo concerto →</a>
    `,
    image: '/images/concerti-open-air.webp',
  },
  {
    id: '5',
    slug: 'stand-fieristico-domande-service-tecnico',
    title: 'Stand fieristico: le 5 domande da fare al service tecnico prima della fiera',
    date: '2026-11-25',
    dateModified: '2026-11-30',
    tag: 'Fiere',
    excerpt:
      'Luce sbagliata, audio invadente, schermi illeggibili: come evitarli scegliendo il fornitore giusto.',
    content: `
      <a class="blog-cta" href="/servizi/stand-fieristici/">Scopri il service per stand fieristici →</a>

      <h2>Perché la parte tecnica può distruggere un ottimo stand</h2>
      <p>Hai investito mesi nel design dello stand, nel briefing commerciale, nel materiale da portare. Poi arrivi in fiera e scopri che le luci lavano tutto il prodotto nello stesso tono piatto, l'audio disturba lo stand accanto e lo schermo è illeggibile perché il padiglione è inondato di luce zenitale.</p>
      <p>Questi non sono problemi di sfortuna. Sono problemi di scelta del fornitore.</p>

      <h2>Domanda 1: Avete esperienza con location simili alla nostra?</h2>
      <p>Spazi espositivi grandi, padiglioni con luce zenitale intensa, stand aperti su tre lati, strutture temporanee su pavimento in resina: non tutti i contesti fieristici si gestiscono allo stesso modo.</p>
      <p>Un fornitore con esperienza su stand di dimensioni e format simili al tuo ha già risolto i problemi che tu stai per incontrare. Uno che viene da eventi completamente diversi li scopre durante il montaggio.</p>

      <h2>Domanda 2: Come gestite l'illuminazione con la luce ambientale del padiglione?</h2>
      <p>I padiglioni fieristici hanno luce zenitale intensa — spesso tra 500 e 1.000 lux. Se il tuo sistema di illuminazione non supera quel livello sull'oggetto esposto, la luce di accento sparisce e il prodotto si appiattisce.</p>
      <p>Le variabili da gestire sono tre:</p>
      <ul>
        <li><strong>Rapporto di contrasto:</strong> la luce di accento deve essere almeno 3–5 volte più intensa della luce ambiente per creare separazione visiva</li>
        <li><strong>Temperatura colore:</strong> 3.000K per tessuti e materiali caldi, 4.000–4.500K per metalli, vetro, tecnologia</li>
        <li><strong>Ottica del proiettore:</strong> angoli stretti (8°–15°) per prodotti singoli, angoli medi (25°–36°) per superfici più ampie</li>
      </ul>
      <p>Un fornitore che porta strip LED da cantiere per illuminare prodotti di design non ha capito di cosa si tratta.</p>



      <h2>Domanda 3: Qual è il piano per l'audio senza disturbare gli stand vicini?</h2>
      <p>Le fiere hanno regolamenti sul livello massimo SPL misurabile al bordo dello stand — spesso 70–75 dB(A). Superarli porta a un avvertimento; reiterare porta allo spegnimento forzato dell'impianto.</p>
      <p>Le soluzioni esistono: diffusori a colonna con beam steering verticale, che concentrano il suono in basso senza dispersione laterale; sistemi directional audio per applicazioni specifiche; configurazioni cardioidali per limitare la propagazione sul retro.</p>
      <p>La domanda pratica: <em>Che tipo di diffusori usate per gli stand? Come gestite il livello ai bordi?</em> Chi risponde con "regoliamo il volume" non ha una soluzione, ha un'intenzione.</p>

      <h2>Domanda 4: Come si aggiornano i contenuti video durante la fiera?</h2>
      <p>Uno schermo che manda in loop lo stesso video per quattro giorni di fiera è uno schermo che nessuno guarda dal secondo giorno in poi.</p>
      <p>Chiarisci subito:</p>
      <ul>
        <li>Chi aggiorna i contenuti e come — da tablet in autonomia, via USB, o solo con il tecnico in loco?</li>
        <li>I contenuti sono pre-caricati offline o serve connessione internet (inaffidabile in molti padiglioni)?</li>
        <li>Se vuoi modificare qualcosa il giorno due, quanto tempo serve e quanto costa?</li>
      </ul>
      <p>Un sistema gestibile in autonomia dal tuo personale commerciale vale la complessità aggiuntiva in fase di setup.</p>

      <img class="blog-inline-img" src="/images/convention-studio.webp" alt="Allestimento video e schermi per stand fieristico con contenuti brandizzati" loading="lazy" />

      <h2>Domanda 5: Cosa è incluso nell'assistenza durante i giorni di fiera?</h2>
      <p>La distinzione che conta non è quante ore lavorano il giorno del montaggio — è cosa succede se qualcosa si rompe il giorno due mentre la fiera è aperta.</p>
      <p>Tre scenari con risposte diverse:</p>
      <ul>
        <li><strong>Noleggio puro:</strong> l'attrezzatura è tua per quei giorni, i problemi sono tuoi</li>
        <li><strong>Montaggio e smontaggio inclusi, assistenza no:</strong> se una testa cade, chiami e aspetti</li>
        <li><strong>Servizio con reperibilità:</strong> il tecnico è raggiungibile e, se necessario, interviene entro tempi definiti</li>
      </ul>
      <p>Per uno stand che rappresenta il brand dell'azienda in un contesto competitivo, la terza opzione non è un lusso.</p>

      <h2>La differenza tra illuminazione da fiera e illuminazione da negozio</h2>
      <p>Non si tratta della stessa cosa. In un punto vendita l'obiettivo è creare atmosfera continua. In fiera l'obiettivo è attirare attenzione dall'esterno dello stand in pochi secondi, in competizione con decine di espositori vicini.</p>
      <p>Questo richiede fixture con apertura più stretta, posizionamento più aggressivo, contrasto più alto. Una strip LED perimetrale fa luce; non fa guardare.</p>

      <p>Hai una fiera in programma? Raccontaci dimensioni dello stand, tipo di prodotto esposto e location: ti proponiamo la soluzione tecnica più adatta.</p>

      <a class="blog-cta" href="/servizi/stand-fieristici/">Richiedi un preventivo per il tuo stand →</a>
    `,
    image: '/images/stand_fiera.webp',
  },
  {
    id: '6',
    slug: 'audio-luci-matrimonio-guida-tecnica',
    title: 'Matrimonio in villa: guida tecnica all\'audio e alle luci per cerimonia e ricevimento',
    date: '2026-11-20',
    dateModified: '2026-11-30',
    tag: 'Matrimoni',
    excerpt:
      'Dall\'audio per gli speech alla luce per il ballo: come scegliere il service tecnico senza rovinare l\'atmosfera.',
    content: `
      <a class="blog-cta" href="/servizi/eventi-privati/">Scopri il service per eventi privati →</a>

      <h2>Il service tecnico a un matrimonio: invisibile ma essenziale</h2>
      <p>La differenza tra un matrimonio dove tutto scorre e uno dove si percepisce qualcosa che non va è quasi sempre tecnica. Un microfono che fischia durante gli speech, una musica troppo alta che copre le conversazioni a cena, luci uguali dall'aperitivo al ballo: non rovinano il ricordo, ma lo appesantiscono.</p>
      <p>La parte tecnica non deve farsi notare. Per non farsi notare, deve essere progettata.</p>

      <h2>Cerimonia: audio per gli speech</h2>

      <h3>Microfono per chi officia e per gli sposi</h3>
      <p>Il lavalier — il microfono a clip sul bavero — è la scelta standard per chi officia e per gli sposi durante il rito. Dà le mani libere, non è visibile nelle foto frontali, funziona anche quando chi parla abbassa la testa o si gira.</p>
      <p>Il palmare è un'alternativa per chi legge da un foglio o preferisce gestire il microfono in prima persona. Richiede più coordinamento logistico ma dà più controllo a chi parla.</p>

      <h3>Audio outdoor: le variabili che cambiano tutto</h3>
      <p>Una cerimonia all'aperto ha condizioni acustiche opposte a quelle di una sala: nessuna riflessione, dispersione del suono, vento che può creare rumori sul microfono e variare la pressione sonora percepita.</p>
      <p>Le soluzioni: diffusori orientati sulla platea con angolo stretto per limitare la dispersione laterale, monitoraggio del livello in tempo reale durante la cerimonia. Non basta alzare il volume.</p>

      <img class="blog-inline-img" src="/images/wedding-panorama.webp" alt="Cerimonia matrimonio in villa con allestimento audio e luci" loading="lazy" />

      <h2>Cocktail e cena: la musica al volume giusto</h2>
      <p>La musica durante la cena deve essere presente, non protagonista. Il parametro è semplice: i commensali si sentono parlare senza alzare la voce.</p>
      <p>Il problema è che la sala suona diversamente vuota e piena. Durante il soundcheck del pomeriggio il volume sembra giusto; quando arrivano 120 persone, l'assorbimento acustico cambia e quello che sembrava equilibrato diventa troppo basso. Un tecnico esperto calibra tenendo conto di questo — non imposta un livello fisso e lascia girare.</p>

      <h2>Ballo: quando serve un sistema audio vero</h2>

      <h3>Subwoofer: sì o no?</h3>
      <p>Dipende dalla location e da cosa succede fuori. Per una villa con vicini a distanza ravvicinata o con ordinanze comunali sul rumore notturno, un subwoofer che spinge sotto gli 80 Hz è il modo più rapido per ricevere un intervento. Per una location isolata con spazio esterno ampio, è quello che dà al ballo la fisicità che si sente nel petto.</p>
      <p>Verifica prima della serata: qual è il limite di orario per la musica amplificata? C'è un livello SPL massimo indicato dalla location o dal comune?</p>

      <h3>Protezione dell'impianto outdoor notturno</h3>
      <p>La condensa notturna — specialmente in estate, tra le 2 e le 4 — può danneggiare diffusori non progettati per l'esterno. Per balli outdoor in notturna: fixture e diffusori con certificazione IP adeguata, copertura dei rack in caso di umidità, piano di rientro rapido se cambia il meteo.</p>

      <h2>Le luci che cambiano con la serata</h2>
      <p>Un matrimonio ha tre momenti luminosi completamente diversi. Gestirli con un'unica impostazione è la scelta più comune — e quella che si nota di più.</p>

      <h3>Cena</h3>
      <p>Luce calda, bassa intensità, non diretta sui tavoli. L'obiettivo è creare un'atmosfera soffusa che valorizzi la sala senza distrarre. Uplighting perimetrale sulle pareti, eventuale luce d'accento sui centrotavola se la location lo richiede.</p>

      <h3>Primo ballo</h3>
      <p>È il momento dove la coppia è al centro. Uno spot dedicato — un proiettore motorizzato o un follow spot tradizionale — separa gli sposi dallo sfondo e crea il frame visivo che tutti fotografano. Il resto della sala rimane in penombra.</p>

      <h3>Ballo collettivo</h3>
      <p>Cambio di registro: colori più saturi, wash dinamici, effetti ritmici se il genere musicale lo supporta. L'obiettivo non è trasformare la location in una discoteca — è dare energia senza snaturare il contesto.</p>

      <img class="blog-inline-img" src="/images/privati-audio.webp" alt="Impianto audio per ballo matrimonio con service tecnico" loading="lazy" />

      <h2>Cosa chiedere al service prima di firmare</h2>
      <ul>
        <li>Il sopralluogo in location è incluso, o viene fatturato separatamente?</li>
        <li>C'è un tecnico dedicato per tutta la durata della serata, dall'allestimento al termine del ballo?</li>
        <li>Se un componente si guasta durante l'evento, qual è il piano?</li>
        <li>Avete già lavorato in questa location o in location simili per dimensioni e tipo di spazio?</li>
      </ul>

      <p>Raccontaci la location, la data e il numero di ospiti: ti proponiamo l'allestimento tecnico più adatto.</p>

      <a class="blog-cta" href="/servizi/eventi-privati/">Richiedi un preventivo per il tuo evento privato →</a>
    `,
    image: '/images/wedding-night.webp',
  },
];

// ─── Funzioni CRUD legacy (sistema admin rimosso) ─────────────────────────────
// Queste funzioni non sono più invocate dal codice di produzione.
// Mantenute per evitare errori di import se altri file le referenziano.

/**
 * getBlogArticles
 * Legge gli articoli da localStorage (admin legacy) o restituisce
 * defaultArticles come fallback. Il try/catch gestisce ambienti
 * senza localStorage (SSR, crawler, privacy mode).
 *
 * @returns {object[]} Array di articoli (localStorage o default)
 */
export const getBlogArticles = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (_) {
    // localStorage non disponibile (crawler, privacy mode)
  }
  return defaultArticles;
};

