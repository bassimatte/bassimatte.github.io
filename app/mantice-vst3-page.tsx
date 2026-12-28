import type { Metadata } from "next";

const site = "https://bassimatte.github.io";
const pages = { en: "/officina/mantice-vst3/", it: "/it/officina/mantice-vst3/" };
const screenshot = "/officina/mantice-vst3.png?rev=playing";
const publishedScreenshot = `${site}/public${screenshot}`;
const repository = "https://github.com/bassimatte/mantice-vst3";
const version = "1.4.0";
const release = `${repository}/releases/tag/v${version}`;
const download = `${repository}/releases/download/v${version}/MANTICE-VST3-${version}-macOS-arm64.zip`;
const sourceRevision = "cbc27fa967d9452de81d1c7c53f7def09e5123af";
const releaseSource = `${repository}/tree/${sourceRevision}`;
const releaseFiles = `${repository}/blob/${sourceRevision}`;
const license = `${releaseFiles}/LICENSE`;

const english = {
  lang: "en",
  locale: "en_US",
  home: "/",
  title: "MANTICE VST3 — Free Ambient Drone Synth for macOS",
  description: "Download MANTICE VST3, a free ambient drone synthesizer by Matteo Bassi for Apple silicon Macs. Layer FM, subtractive, granular, and wavetable synthesis in your DAW.",
  alt: "MANTICE VST3 playing the Harmonic Lantern preset, with ribbons moving across the Aurora visualizer",
  skip: "Skip to content",
  homeLabel: "Matteo Bassi, home",
  nav: "MANTICE VST3 navigation",
  languages: "Language selection",
  install: "Installation",
  features: "Features",
  download: "Download VST3",
  release: "Release notes",
  subtitle: "Ambient drone synthesizer for macOS",
  intro: "Build slowly evolving drones in your DAW. Blend independent layers of FM, subtractive, granular, and wavetable synthesis, then shape how the sound changes over time.",
  requirements: "macOS 14+ · Apple silicon · VST3 host",
  caption: "Harmonic Lantern playing in MANTICE with the Aurora visualizer.",
  featureList: [
    ["Layer different engines", "Build a patch from four synthesis types. Shape each layer with its own filter, effects, and spatial motion."],
    ["Make the sound evolve", "Draw automation curves or use Morphing Journeys to move between patches. Watch each layer respond in the Aurora visualizer."],
    ["Keep your sounds", "Start with a factory preset and save your own patches to My Presets. Reopen them across DAW projects on the same Mac, or use YAML to import and export them."],
  ],
  installTitle: "Install MANTICE VST3",
  installSteps: [
    "Quit your DAW, download the ZIP, and extract MANTICE.vst3.",
    "Reopen your DAW and rescan VST3 plug-ins. Add MANTICE to an instrument track and choose a preset.",
  ],
  copyTo: "Copy MANTICE.vst3 to",
  folder: "Create the folder if needed.",
  playback: "In MIDI mode, a note starts the drone. Transport follows your DAW’s playback, and Free Run plays while the DAW processes the track.",
  signing: "The bundle is signed ad hoc. macOS may display a security warning.",
  guide: "VST3 user guide (English)",
  licenseTitle: "License and source",
  licenseText: "Free to use, including for professional creative work. Source available under the Bassimat Software License v1.1.",
  license: "Bassimat Software License v1.1",
  source: "Source for this release",
  checksum: "ZIP checksum and third-party credits",
  browser: "Play MANTICE in your browser",
  back: "Officina VST3 catalog",
  size: "ZIP · 142 MB",
};

const italianCopy: typeof english = {
  lang: "it",
  locale: "it_IT",
  home: "/it/",
  title: "MANTICE VST3 — Sintetizzatore gratuito per droni ambient su macOS",
  description: "Scarica MANTICE VST3, il sintetizzatore gratuito di Matteo Bassi per droni ambient su Mac con Apple silicon. Combina sintesi FM, sottrattiva, granulare e wavetable nella tua DAW.",
  alt: "MANTICE VST3 riproduce il preset Harmonic Lantern e i nastri scorrono nel visualizzatore Aurora",
  skip: "Vai al contenuto",
  homeLabel: "Matteo Bassi, pagina iniziale",
  nav: "Navigazione MANTICE VST3",
  languages: "Selezione lingua",
  install: "Installazione",
  features: "Funzionalità",
  download: "Scarica VST3",
  release: "Note di rilascio",
  subtitle: "Sintetizzatore per droni ambient su macOS",
  intro: "Crea droni in lenta evoluzione nella tua DAW. Combina livelli indipendenti di sintesi FM, sottrattiva, granulare e wavetable e modella il suono nel tempo.",
  requirements: "macOS 14+ · Apple silicon · Host VST3",
  caption: "Il preset Harmonic Lantern in riproduzione con il visualizzatore Aurora.",
  featureList: [
    ["Combina più motori", "Crea una patch con quattro tipi di sintesi. Modella ogni livello con filtri, effetti e movimenti spaziali indipendenti."],
    ["Fai evolvere il suono", "Disegna curve di automazione o usa Morphing Journeys per passare da una patch all’altra. Segui ogni livello nel visualizzatore Aurora."],
    ["Salva i tuoi suoni", "Parti da un preset di fabbrica e salva le tue patch in My Presets. Ritrovale nei progetti della tua DAW sullo stesso Mac o usa YAML per importarle ed esportarle."],
  ],
  installTitle: "Installa MANTICE VST3",
  installSteps: [
    "Chiudi la DAW, scarica il file ZIP ed estrai MANTICE.vst3.",
    "Riapri la DAW e ripeti la scansione dei plug-in VST3. Aggiungi MANTICE a una traccia strumento e scegli un preset.",
  ],
  copyTo: "Copia MANTICE.vst3 in",
  folder: "Crea la cartella se necessario.",
  playback: "In modalità MIDI, una nota avvia il drone. Transport segue la riproduzione della DAW e Free Run suona mentre la DAW elabora la traccia.",
  signing: "Il plug-in ha una firma ad hoc. macOS potrebbe mostrare un avviso di sicurezza.",
  guide: "Guida al VST3 (in inglese)",
  licenseTitle: "Licenza e codice sorgente",
  licenseText: "Uso gratuito anche per attività creative professionali. Codice sorgente disponibile con la Bassimat Software License v1.1.",
  license: "Bassimat Software License v1.1",
  source: "Codice sorgente di questa versione",
  checksum: "Checksum dello ZIP e crediti di terze parti",
  browser: "Suona MANTICE nel browser",
  back: "Catalogo Officina VST3",
  size: "ZIP · 142 MB",
};

export function manticeVst3Metadata(italian = false): Metadata {
  const copy = italian ? italianCopy : english;
  const canonical = italian ? pages.it : pages.en;
  const images = [{ url: publishedScreenshot, width: 2400, height: 1440, alt: copy.alt }];
  return {
    title: copy.title,
    description: copy.description,
    keywords: [],
    alternates: { canonical, languages: { ...pages, "x-default": pages.en } },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website", url: canonical, title: copy.title, description: copy.description,
      siteName: "Matteo Bassi / bassimat", locale: copy.locale, images,
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images },
  };
}

export function ManticeVst3Page({ italian = false }: { italian?: boolean }) {
  const copy = italian ? italianCopy : english;
  const productUrl = site + pages.en;
  const pageUrl = site + (italian ? pages.it : pages.en);
  const productId = `${productUrl}#software`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: copy.title,
        description: copy.description, inLanguage: copy.lang, mainEntity: { "@id": productId },
      },
      {
        "@type": "SoftwareApplication", "@id": productId, name: "MANTICE VST3", url: productUrl,
        description: copy.description, applicationCategory: "MultimediaApplication",
        operatingSystem: "macOS 14 or later", processorRequirements: "Apple silicon",
        softwareRequirements: "VST3-compatible DAW", softwareVersion: version,
        isAccessibleForFree: true, downloadUrl: download, license, screenshot: publishedScreenshot,
        offers: { "@type": "Offer", price: 0, priceCurrency: "EUR", url: download },
        creator: { "@type": "Person", "@id": `${site}/#person`, name: "Matteo Bassi", url: `${site}/` },
      },
    ],
  };

  return (
    <div className="mantice-product" lang={copy.lang}>
      <link rel="stylesheet" href="/mantice-vst3.css" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">{copy.skip}</a>
      <header className="site-header">
        <a className="wordmark" href={copy.home} aria-label={copy.homeLabel}>
          <span className="wordmark-mark">MB</span><span className="wordmark-handle">/ bassimat</span>
        </a>
        <nav aria-label={copy.nav}>
          <a href="#features">{copy.features}</a>
          <a href="#installation">{copy.install}</a>
          <a href={`${copy.home}#vst3`}>Officina</a>
        </nav>
        <div className="language-switcher" aria-label={copy.languages}>
          <a href={pages.en} hrefLang="en" lang="en" className={italian ? undefined : "active"} aria-current={italian ? undefined : "page"}>EN</a>
          <i aria-hidden="true">/</i>
          <a href={pages.it} hrefLang="it" lang="it" className={italian ? "active" : undefined} aria-current={italian ? "page" : undefined}>IT</a>
        </div>
      </header>
      <main id="main">
        <section className="mantice-hero" id="mantice-vst3" aria-labelledby="mantice-title">
          <div className="mantice-intro">
            <p className="mantice-byline">{copy.subtitle} · Matteo Bassi</p>
            <h1 id="mantice-title">MANTICE VST3</h1>
            <p className="mantice-lead">{copy.intro}</p>
            <div className="mantice-actions">
              <a className="button button-primary" href={download}>{copy.download} <span aria-hidden="true">↓</span></a>
              <a className="mantice-link" href="#installation">{copy.install} <span aria-hidden="true">↓</span></a>
            </div>
            <p className="mantice-spec">{copy.requirements}</p>
            <p className="mantice-spec">v{version} · {copy.size} · <a className="mantice-link" href={release}>{copy.release}</a></p>
          </div>
          <figure className="mantice-preview">
            <a href={screenshot}><img src={screenshot} alt={copy.alt} width={2400} height={1440} fetchPriority="high" decoding="async" /></a>
            <figcaption>{copy.caption}</figcaption>
          </figure>
        </section>
        <section className="mantice-section" id="features" aria-labelledby="features-title">
          <h2 id="features-title">{copy.features}</h2>
          <div className="mantice-features">
            {copy.featureList.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </section>
        <section className="mantice-section mantice-install" id="installation" aria-labelledby="installation-title">
          <h2 id="installation-title">{copy.installTitle}</h2>
          <div>
            <ol>
              <li>{copy.installSteps[0]}</li>
              <li>{copy.copyTo} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {copy.folder}</li>
              <li>{copy.installSteps[1]}</li>
            </ol>
            <p>{copy.playback}</p>
            <p className="mantice-note">{copy.signing}</p>
            <a className="mantice-link" href={`${releaseFiles}/vst3/README.md`}>{copy.guide} <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="mantice-section mantice-install" aria-labelledby="license-title">
          <h2 id="license-title">{copy.licenseTitle}</h2>
          <div>
            <p>{copy.licenseText}</p>
            <ul className="mantice-resources">
              <li><a className="mantice-link" href={license}>{copy.license} <span aria-hidden="true">↗</span></a></li>
              <li><a className="mantice-link" href={releaseSource}>{copy.source} <span aria-hidden="true">↗</span></a></li>
              <li><a className="mantice-link" href={release}>{copy.checksum} <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
        </section>
      </main>
      <footer>
        <p className="footer-name">Matteo Bassi <span>/ bassimat</span></p>
        <div className="footer-links">
          <a href="/mantice/">{copy.browser} <span aria-hidden="true">↗</span></a>
          <a href={`${copy.home}#vst3`}>{copy.back} <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
