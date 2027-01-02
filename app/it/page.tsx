import { BrowserInstruments, HomeIcon } from "../home-instruments";
import { SoundStudiesSection } from "../sound-studies-section";
import { OfficinaSection } from "../officina-section";
import { AliseoHomeSection } from "../aliseo-components";
import { SiteHeader } from "../site-header";

const projects = [
  {
    number: "01",
    name: "Mantice",
    caption: "DRONE / CONTINUO",
    description: "Con Mantice puoi creare droni. Prova il preset Amber Horizon e senti come cambia il timbro mentre suona.",
    live: "https://bassimatte.github.io/mantice/",
    code: "https://github.com/bassimatte/mantice",
    vst3Card: "#mantice-vst3",
    samples: ["https://cdn.freesound.org/previews/860/860122_15636277-hq.mp3"],
    sampleNames: ["expanding_drone"],
    sampleGainsDb: [0],
  },
  {
    number: "02",
    name: "Glorb",
    caption: "PROCESSO / EMERSIONE",
    description: "Glorb ricrea da zero il verso degli insetti e i bip dei vecchi videogiochi.",
    live: "https://bassimatte.github.io/glorb/",
    code: "https://github.com/bassimatte/glorb",
    samples: [
      "https://cdn.freesound.org/previews/855/855481_15636277-hq.mp3",
      "https://cdn.freesound.org/previews/855/855564_15636277-hq.mp3",
    ],
    sampleNames: ["ui", "insects"],
    sampleGainsDb: [-1.5, -8.4],
  },
  {
    number: "03",
    name: "Campana",
    caption: "PERCUSSIONE / DECADIMENTO",
    description: "Prova ad accorciare la pausa fra un rintocco e l’altro. A un certo punto le note si sovrappongono e senti un accordo.",
    live: "https://bassimatte.github.io/campana/",
    code: "https://github.com/bassimatte/campana",
    samples: ["https://cdn.freesound.org/previews/855/855554_15636277-hq.mp3"],
    sampleNames: ["aurora"],
    sampleGainsDb: [-2.1],
  },
  {
    number: "04",
    name: "Maresono",
    caption: "SPETTRO / MAREA",
    description: "Maresono ricrea il rumore delle onde a partire da registrazioni di ocean drum artigianali. Il suono cambia di continuo, senza loop. Puoi esportare fino a due ore di audio.",
    live: "https://bassimatte.github.io/maresono/",
    code: "https://github.com/bassimatte/maresono",
    samples: ["/audio/maresono-onda-lunga-sample.mp3"],
    sampleNames: ["onda_lunga"],
    sampleGainsDb: [0],
  },
  {
    number: "05",
    name: "Filigrana",
    caption: "SEGNO / PERCORSO / MELODIA",
    description: "Tre voci seguono le linee di un disegno. Fai partire una voce da un altro punto e ascolta come cambia la melodia.",
    live: "https://bassimatte.github.io/filigrana/",
    code: "https://github.com/bassimatte/filigrana",
    samples: ["/audio/filigrana-sample.mp3"],
    sampleNames: ["calm_trio"],
    sampleGainsDb: [0],
  },
];

const archiveSounds = [
  {
    id: "839053",
    title: "Paesaggio ambient granulare in Do maggiore a 120 BPM",
    duration: "04:16",
    preview: "https://cdn.freesound.org/previews/839/839053_15636277-hq.mp3",
  },
  {
    id: "861210",
    title: "Droni ambient, vento e campane che si espandono nella mente",
    duration: "03:00",
    preview: "https://cdn.freesound.org/previews/861/861210_15636277-hq.mp3",
  },
  {
    id: "845391",
    title: "Pad simile a un drone ringhiante per dark ambient",
    duration: "00:30",
    preview: "https://cdn.freesound.org/previews/845/845391_15636277-hq.mp3",
  },
  {
    id: "859546",
    title: "Paesaggio sonoro minimale di pianoforte vintage in Do minore",
    duration: "43:57",
    preview: "https://cdn.freesound.org/previews/859/859546_15636277-hq.mp3",
  },
  {
    id: "861250",
    title: "Glitch organici rimbalzanti con toni scintillanti e un drone di fondo",
    duration: "06:12",
    preview: "https://cdn.freesound.org/previews/861/861250_15636277-hq.mp3",
  },
  {
    id: "884991",
    title: "Texture di pianoforte etereo con riverbero scintillante sulle alte frequenze",
    duration: "02:02",
    preview: "https://cdn.freesound.org/previews/884/884991_15636277-hq.mp3",
  },
  {
    id: "880227",
    title: "Paesaggio ambient sognante al Santuario delle Acque, nelle valli del Guaratuba",
    duration: "03:30",
    preview: "https://cdn.freesound.org/previews/880/880227_15636277-hq.mp3",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://bassimatte.github.io/#person",
      name: "Matteo Bassi",
      alternateName: "bassimat",
      url: "https://bassimatte.github.io/",
      sameAs: [
        "https://github.com/bassimatte",
        "https://freesound.org/people/bassimat/",
        "https://t.me/m1285b",
        "https://wa.me/bassimat",
      ],
      knowsAbout: [
        "Strumenti generativi",
        "Sound design sperimentale",
        "Trasformazione sonora",
        "Sintesi audio",
      ],
    },
    ...projects.map((project) => ({
      "@type": "SoftwareApplication",
      name: project.name,
      url: project.live,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web browser",
      isAccessibleForFree: true,
      creator: { "@id": "https://bassimatte.github.io/#person" },
      description: project.description,
    })),
    {
      "@type": "SoftwareApplication",
      name: "ALISEO",
      url: "https://bassimatte.github.io/it/aliseo/",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "iPadOS 17 o successivo",
      isAccessibleForFree: true,
      creator: { "@id": "https://bassimatte.github.io/#person" },
    },
  ],
};

export default function HomeItaliano() {
  return (
    <div lang="it">
      <a className="skip-link" href="#main">Vai al contenuto</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <SiteHeader italian />
      <link rel="stylesheet" href="/homepage.css" precedence="default" />
      <script src="/homepage.js" defer />

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal-dot" aria-hidden="true" />Autore e sperimentatore sonoro · Italia</p>
            <h1>Matteo Bassi<span>suoni dal nulla.</span></h1>
            <p className="hero-intro">Creo strumenti generativi e sperimento con i suoni. Mi piace lasciarmi guidare da quello che non mi aspetto.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#instruments">Strumenti nel Browser <HomeIcon icon="down" /></a>
              <a className="button button-secondary" href="#officina">VST3 &amp; Max for Live <HomeIcon icon="down" /></a>
              <a className="button button-secondary" href="#listen">Ascolta <HomeIcon icon="down" /></a>
            </div>
          </div>

          <div className="aurora">
            <canvas data-art="field" aria-hidden="true" />
            <button type="button" className="motion" hidden aria-label="Pausa animazione"><i /><i /></button>
          </div>
        </section>

        <BrowserInstruments projects={projects} italian />
        <OfficinaSection italian />

        <section id="listen" aria-labelledby="listen-title">
          <div className="listen-heading">
            <h2 id="listen-title">Ascolta</h2>
            <div className="listen-options">
              <a className="button button-secondary" href="#sound-studies">Studi sul suono <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#sounds">Archivio Freesound <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <SoundStudiesSection italian />

          <section className="sounds-section" id="sounds">
            <div className="sounds-orbit" aria-hidden="true"><span /><span /><span /><i /></div>
            <div className="sounds-copy">
              <p className="section-number">04 — ARCHIVIO FREESOUND</p>
              <h3>I suoni che registro e quelli che creo</h3>
              <p>Su Freesound pubblico registrazioni sul campo, suoni di sintesi e rumori di tutti i giorni che ho rielaborato. Li condivido perché tu possa usarli nei tuoi progetti e trasformarli a modo tuo.</p>
              <div className="sound-topics" aria-label="Temi dell’archivio sonoro">
                <span>REGISTRAZIONI</span><span>AMBIENT</span><span>FOLEY</span><span>GENERATIVO</span><span>GRANULARE</span>
              </div>
              <div className="archive-list" aria-label="Suoni scelti dall’archivio">
                {archiveSounds.map((sound) => (
                  <div className="archive-item" key={sound.id}>
                    <button
                      className="archive-play"
                      type="button"
                      data-sample-project="archive"
                      data-sample-label={sound.title}
                      data-samples={sound.preview}
                      data-sample-names={sound.id}
                      aria-label={`Ascolta ${sound.title}`}
                      aria-pressed="false"
                    ><span className="sample-icon" aria-hidden="true">▶</span></button>
                    <strong>{sound.title}{sound.id === "880227" && <><br /><small>Elaborazione da una registrazione di <a href="https://freesound.org/people/ricardoemfield/sounds/838365/" target="_blank" rel="noreferrer">ricardoemfield</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a></small></>}</strong>
                    <span className="archive-duration">{sound.duration}</span>
                    <a href={`https://freesound.org/people/bassimat/sounds/${sound.id}/`} target="_blank" rel="noreferrer">Freesound <span aria-hidden="true">↗</span></a>
                  </div>
                ))}
              </div>
              <a className="text-link" href="https://freesound.org/people/bassimat/" target="_blank" rel="noreferrer">Visita bassimat su Freesound <span aria-hidden="true">↗</span></a>
            </div>
          </section>
        </section>

        <AliseoHomeSection italian />

        <section className="about-section" id="about">
          <p className="section-number">06 — CHI SONO</p>
          <div className="about-grid">
            <h2>La curiosità è lo<span>strumento.</span></h2>
            <div className="about-copy">
              <p className="about-lead">Mi affascina creare qualcosa dal nulla.</p>
              <p>Per me, creare suoni è una via di mezzo tra sperimentazione e meditazione. Mi permette di rallentare, ascoltare e soffermarmi su quello che non mi aspettavo di sentire.</p>
              <p>Costruisco questi strumenti perché anche altri possano provare la stessa esperienza. Giocaci un po’ e vedi cosa succede.</p>
              <div className="about-links">
                <a href="https://github.com/bassimatte" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href="https://freesound.org/people/bassimat/" target="_blank" rel="noreferrer">Freesound <span aria-hidden="true">↗</span></a>
                <a href="/it/support/">Sostieni <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-number">07 — CONTATTI</p>
          <div className="contact-grid">
            <div className="contact-copy">
              <h2>Scrivimi.</h2>
              <p>
                Rispondo volentieri alle domande e mi fa piacere ricevere suggerimenti o proposte di collaborazione. Puoi scrivermi via email, Telegram o WhatsApp anche solo per fare due chiacchiere sul suono.
              </p>
            </div>
            <div className="contact-actions">
              <button className="contact-card contact-email" type="button" data-email-link="YmFzc2kubWF0dGVvQGdtYWlsLmNvbQ==" aria-label="Invia un’email a Matteo Bassi">
                <span className="contact-label">Email</span>
                <strong>Invia un’email</strong>
                <i aria-hidden="true">↗</i>
              </button>
              <a className="contact-card contact-telegram" href="https://t.me/m1285b" target="_blank" rel="noreferrer">
                <span className="contact-label">Telegram</span>
                <strong>@m1285b</strong>
                <i aria-hidden="true">↗</i>
              </a>
              <a className="contact-card contact-whatsapp" href="https://wa.me/bassimat" target="_blank" rel="noreferrer">
                <span className="contact-label">WhatsApp</span>
                <strong>@bassimat</strong>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div><p className="footer-name">Matteo Bassi <span>/ bassimat</span></p><p>Strumenti generativi · trasformazione sonora · strumenti open source</p></div>
        <div className="footer-links"><a href="/guides/" hrefLang="en">Tutte le guide (EN)</a><a href="#about">Chi sono</a><a href="/it/support/">Sostieni</a><a href="#contact">Contatti</a><a href="#top">Torna su <span aria-hidden="true">↑</span></a></div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang='it';` }} />
      <script dangerouslySetInnerHTML={{ __html: `(function(){var b=document.querySelector('[data-email-link]');if(!b)return;b.addEventListener('click',function(){window.location.href='mailto:'+atob(b.getAttribute('data-email-link'));});})();` }} />
    </div>
  );
}
