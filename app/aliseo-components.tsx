import { SiteHeader } from "./site-header";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/K1fZXjpc";
const ELEKTRONAUTS_URL = "https://www.elektronauts.com/t/beta-aliseo-an-ipad-sample-manager-and-project-backup-tool-for-digitakt-ii/255080";

function HomeArt({ italian = false }: { italian?: boolean }) {
  return (
    <>
      <div className="aliseo-home-grid" />
      <div className="aliseo-terminal aliseo-terminal-left"><span>IPAD</span><b>{italian ? "FILE" : "FILES"}</b><i /><i /></div>
      <div className="aliseo-terminal aliseo-terminal-right"><span>DIGITAKT</span><b>+DRIVE</b><i /><i /></div>
      <div className="aliseo-wind">{Array.from({ length: 7 }, (_, index) => <span key={index} />)}</div>
      <div className="aliseo-grains">{Array.from({ length: 8 }, (_, index) => <i key={index} />)}</div>
      <div className="aliseo-wave">{Array.from({ length: 22 }, (_, index) => <i key={index} />)}</div>
      <p className="aliseo-art-label">{italian ? "SUONO IN TRANSITO" : "SOUND IN TRANSIT"} / 01</p>
      <p className="aliseo-rec"><span />REC / 24 BIT</p>
    </>
  );
}

export function AliseoHomeSection({ italian = false }: { italian?: boolean }) {
  const href = italian ? "/it/aliseo/" : "/aliseo/";
  const verbs = italian ? ["Prepara", "Trasferisci", "Registra", "Proteggi"] : ["Prepare", "Transfer", "Record", "Protect"];
  return (
    <>
      <link rel="stylesheet" href="/aliseo-home.css" />
      <section className="aliseo-home-section" id="aliseo">
        <div className="aliseo-home-heading">
          <p className="section-number">05 — {italian ? "FLUSSO DI LAVORO" : "SOUND WORKFLOW"}</p>
          <div>
            <p className="aliseo-home-status"><span />{italian ? "APP NATIVA PER IPAD · BETA PUBBLICA" : "NATIVE IPAD APP · PUBLIC BETA"}</p>
            <h2>Aliseo<small>{italian ? "I campioni del Digitakt II su iPad" : "Your Digitakt II samples on iPad"}</small></h2>
          </div>
        </div>
        <div className="aliseo-home-card">
          <a className="aliseo-home-art" href={href} data-aliseo-action="discover" aria-label={italian ? "Scopri Aliseo" : "Discover Aliseo"}><HomeArt italian={italian} /></a>
          <div className="aliseo-home-copy">
            <p>{italian ? "Ho creato Aliseo, un’app nativa per iPad, per lavorare con il Digitakt II senza passare dal computer. Puoi preparare i campioni, trasferirli da un dispositivo all’altro, registrare l’uscita del Digitakt e fare un backup dei progetti con i relativi campioni." : "I built Aliseo as a native iPad app for the Digitakt II. You can prepare samples and move them between the two devices, record the Digitakt’s output and back up your projects with their samples. You don’t need a computer."}</p>
            <ol>{verbs.map((verb, index) => <li key={verb}><b>0{index + 1}</b>{verb}</li>)}</ol>
            <div className="aliseo-home-meta"><span>IPADOS 17+</span><span>DIGITAKT II</span></div>
            <a className="aliseo-home-link" href={href} data-aliseo-action="discover">{italian ? "Scopri Aliseo" : "Discover Aliseo"} <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <p className="project-description">
          {italian ? "Curo anche il " : "I also maintain the "}
          <a href="https://bassimatte.github.io/digitakt-mod-index/">Digitakt Mod Index</a>
          {italian
            ? ", un catalogo indipendente delle modifiche al firmware di Elektron Digitakt e Digitakt II. Ci trovi le versioni compatibili del sistema operativo e i resoconti delle prove fatte direttamente sui due modelli."
            : ", an independent directory of firmware mods for the Elektron Digitakt and Digitakt II. It lists compatible OS versions and includes reports from tests on the hardware."}
        </p>
      </section>
    </>
  );
}

function FullArt({ italian = false }: { italian?: boolean }) {
  return (
    <div className="aliseo-visual" aria-hidden="true">
      <div className="visual-grid" />
      <div className="terminal terminal-left"><span>IPAD</span><b>{italian ? "FILE" : "FILES"}</b><i /><i /><i /></div>
      <div className="terminal terminal-right"><span>DIGITAKT</span><b>+DRIVE</b><i /><i /><i /></div>
      <div className="wind-field">{Array.from({ length: 7 }, (_, index) => <span key={index} />)}</div>
      <div className="carried-grains">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div>
      <div className="waveform">{Array.from({ length: 24 }, (_, index) => <i key={index} />)}</div>
      <div className="capture"><span />REC / 24 BIT</div>
      <p className="visual-caption">{italian ? "SUONO IN TRANSITO" : "SOUND IN TRANSIT"} / 01</p>
    </div>
  );
}

function MeterPanel({ italian = false }: { italian?: boolean }) {
  return (
    <div className="meter-panel" aria-hidden="true">
      <div className="meter-top"><span>{italian ? "INGRESSO USB" : "USB INPUT"} / STEREO</span><span>48 kHz · 24 bit</span></div>
      <div className="spectral-lines">{Array.from({ length: 20 }, (_, index) => <i key={index} />)}</div>
      <div className="meter-wave" />
      <div className="meter-readout"><b>−12.4</b><span>dBFS</span><em>● {italian ? "SEGNALE" : "SIGNAL"}</em></div>
    </div>
  );
}

export function AliseoPage({ italian = false }: { italian?: boolean }) {
  const home = italian ? "/it/" : "/";
  const directions = italian ? [
    ["Prepara", "Taglia un campione, aggiungi una dissolvenza o dividilo in più parti. Puoi anche unire più campioni, normalizzarli o convertirli in mono.", "TAGLI · DISSOLVENZE"],
    ["Trasferisci", "I file dell’iPad e il +Drive del Digitakt sono affiancati. Trascina un campione, una selezione o un’intera cartella da un lato all’altro.", "FILE · TRASFERIMENTO · ORDINE"],
    ["Registra", "Registra in stereo via USB. Controlla il livello in ingresso e imposta l’avvio automatico quando suoni. Con il pre-roll non perdi il primo colpo.", "MONITOR · REGISTRAZIONE · 24 BIT"],
    ["Backup", "Salva sull’iPad un progetto con tutti i campioni che usa. Quando ti servono, ripristina il progetto e i campioni sul Digitakt II.", "PROGETTI · CAMPIONI"],
  ] : [
    ["Prepare", "Trim a sample, add a fade or split it into smaller pieces. You can also join samples, normalize them or convert them to mono.", "TRIM · FADE · CHOP"],
    ["Transfer", "View your iPad files and the Digitakt +Drive side by side. Drag a sample, a selection or a whole folder across.", "FILES · TRANSFER · ORGANISE"],
    ["Record", "Record stereo audio over USB. Check the input level, set recording to start when you play and use pre-roll to catch the first hit.", "MONITOR · CAPTURE · 24 BIT"],
    ["Back up", "Save a project and all the samples it uses together on your iPad. Restore them to the Digitakt II when you need them.", "PROJECTS · SAMPLES"],
  ];

  return (
    <div className="aliseo-page" lang={italian ? "it" : "en"}>
      <link rel="stylesheet" href="/aliseo.css" />
      <a className="skip-link" href="#main">{italian ? "Vai al contenuto" : "Skip to content"}</a>
      <div className="ambient ambient-one" aria-hidden="true" /><div className="ambient ambient-two" aria-hidden="true" />
      <SiteHeader italian={italian} path="/aliseo/" />
      <nav className="page-section-nav" aria-label={italian ? "Navigazione Aliseo" : "Aliseo navigation"}>
        <a href="#workflow">{italian ? "Funzioni" : "Features"}</a>
        <a href="#details">{italian ? "Dettagli" : "Details"}</a>
        <a href="#beta">Beta</a>
      </nav>
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal-dot" aria-hidden="true" />{italian ? "App per iPad · Beta pubblica" : "iPad app · Public beta"}</p>
            <h1>Aliseo<span>{italian ? "I campioni del Digitakt II su iPad" : "Your Digitakt II samples on iPad"}</span></h1>
            <p className="hero-intro">{italian ? "Collega il Digitakt II all’iPad via USB. Con Aliseo puoi tagliare un campione e rimandarlo al Digitakt, registrare un pattern o fare il backup di un progetto con i suoi campioni. Puoi fare tutto senza computer." : "Connect your Digitakt II to your iPad by USB. With Aliseo you can trim a sample and send it back, record a pattern or back up a project with its samples. You don’t need a computer."}</p>
            <div className="hero-actions"><a className="button button-primary" href={TESTFLIGHT_URL} data-aliseo-action="testflight" target="_blank" rel="noreferrer">{italian ? "Partecipa su TestFlight" : "Join on TestFlight"} <span aria-hidden="true">↗</span></a><a className="button button-secondary" href="/guides/aliseo/" hrefLang="en">{italian ? "Guida (EN)" : "Guide"}</a><a className="button button-secondary" href={ELEKTRONAUTS_URL} data-aliseo-action="discussion" target="_blank" rel="noreferrer">{italian ? "Discussione sulla beta" : "Beta discussion"} <span aria-hidden="true">↗</span></a></div>
            <ul className="requirements" aria-label={italian ? "Requisiti" : "Requirements"}><li>iPadOS 17+</li><li>Digitakt II</li><li>USB Audio / MIDI</li></ul>
          </div>
          <FullArt italian={italian} />
        </section>
        <section className="workflow-section" id="workflow">
          <div className="section-heading"><p className="section-number">01 — {italian ? "FUNZIONI" : "FEATURES"}</p><h2>{italian ? "Cosa puoi fare con Aliseo" : "What you can do with Aliseo"}</h2><p>{italian ? "Prova a inviare un colpo di cassa al Digitakt. Poi avvia un pattern e registralo sull’iPad." : "Try sending one drum hit to the Digitakt. Then play a pattern and record it back on the iPad."}</p></div>
          <div className="workflow-grid">{directions.map(([title, description, tags], index) => <article className={index === 2 ? "accent" : undefined} key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p><small>{tags}</small></article>)}</div>
        </section>
        <section className="details-section" id="details"><div className="details-copy"><p className="section-number">02 — {italian ? "MODIFICA DEI CAMPIONI" : "SAMPLE EDITING"}</p><h2>{italian ? "Ascolta il loop prima di trasferirlo" : "Check a loop before you send it"}</h2><p>{italian ? "Metti in loop un breve passaggio e segui il cursore sulla forma d’onda. Senti un clic quando il loop riparte? Puoi anche controllare lo spettro e il livello in dBFS mentre modifichi o registri il campione." : "Loop a short section and follow the playhead on the waveform. Listen for a click where the loop starts again. You can also check the spectrum and the level in dBFS as you edit or record."}</p></div><MeterPanel italian={italian} /></section>
        <section className="beta-section" id="beta"><p className="section-number">03 — {italian ? "BETA PUBBLICA" : "PUBLIC BETA"}</p><div><h2>{italian ? "Prova Aliseo sul tuo iPad" : "Try Aliseo on your iPad"}</h2><p>{italian ? "Sto provando Aliseo su diversi modelli di iPad. Se qualcosa non funziona, scrivimi quale iPad usi, che versione del firmware ha il Digitakt II e come li hai collegati." : "I’m testing Aliseo on different iPads and USB setups. If something goes wrong, tell me which iPad and Digitakt II firmware you use and how you connected them."}</p><a className="beta-note" href={TESTFLIGHT_URL} data-aliseo-action="testflight" target="_blank" rel="noreferrer"><span>{italian ? "STATO" : "STATUS"}</span><strong>{italian ? "Partecipa alla beta su TestFlight" : "Join the beta on TestFlight"} <i aria-hidden="true">↗</i></strong></a><a className="beta-guide" href="/guides/aliseo/" hrefLang="en">{italian ? "Guida (EN)" : "Guide"}</a><p className="disclaimer">{italian ? "Aliseo è un progetto indipendente e non è affiliato né approvato da Elektron Music Machines. Digitakt è un marchio di Elektron Music Machines MAV AB." : "Aliseo is an independent project and is not affiliated with or endorsed by Elektron Music Machines. Digitakt is a trademark of Elektron Music Machines MAV AB."}</p></div></section>
      </main>
      <footer><div><p className="footer-name">Matteo Bassi <span>/ bassimat</span></p><p>{italian ? "Strumenti sonori indipendenti · disponibili gratuitamente" : "Independent sound tools · available freely"}</p></div><div className="aliseo-help-links"><a href="/guides/" hrefLang="en">{italian ? "Tutte le guide (EN)" : "All guides"}</a><a href="/aliseo/support/" hrefLang="en">{italian ? "Assistenza Aliseo (EN)" : "Aliseo help"}</a><a href="/aliseo/privacy/" hrefLang="en">{italian ? "Privacy (EN)" : "Privacy Policy"}</a><a href={home}>{italian ? "Torna al portfolio" : "Back to the portfolio"} <span aria-hidden="true">↗</span></a></div></footer>
    </div>
  );
}
