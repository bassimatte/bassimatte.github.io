import type { Metadata } from "next";
import { mantice } from "./mantice-vst3-page";
import { dirama, emberfield, plateau } from "./officina-vst3-products";
import { officinaPaths, vst3Paths } from "./vst3-product-page";

const site = "https://bassimatte.github.io";
const entries = [
  {
    product: mantice,
    en: { type: "Ambient drone synthesizer", summary: "Blend FM, subtractive, granular, and wavetable layers into evolving drones." },
    it: { type: "Sintetizzatore per droni ambient", summary: "Combina livelli di sintesi FM, sottrattiva, granulare e wavetable per creare droni in evoluzione." },
  },
  {
    product: dirama,
    en: { type: "Layered sample instrument", summary: "Layer up to four acoustic recordings and transform each with its own sound engine." },
    it: { type: "Strumento per campioni a livelli", summary: "Sovrapponi fino a quattro registrazioni acustiche e trasforma ciascuna con il suo motore sonoro." },
  },
  {
    product: emberfield,
    en: { type: "Stereo spectral delay", summary: "Draw delay and feedback curves by frequency, or use Freeze to hold the echoes." },
    it: { type: "Delay spettrale stereo", summary: "Disegna curve di ritardo e feedback per frequenza oppure usa Freeze per trattenere gli echi." },
  },
  {
    product: plateau,
    en: { type: "Stereo plate reverb", summary: "Choose from five reverb algorithms and see how long the bass and treble ring on the decay graph." },
    it: { type: "Riverbero stereo a piastra", summary: "Scegli fra cinque algoritmi di riverbero e osserva quanto risuonano bassi e acuti nel grafico del decadimento." },
  },
];

const copy = {
  en: {
    locale: "en_US", home: "/", homeLabel: "Matteo Bassi, home", languages: "Language selection",
    title: "Officina — Free VST3 Plug-ins for Apple Silicon Mac",
    description: "Explore four free VST3 plug-ins by Matteo Bassi for Apple silicon Mac. Compare MANTICE, Dirama, Emberfield, and Plateau and find their downloads and installation guides.",
    heading: "Free VST3 plug‑ins for Mac",
    intro: "Two instruments and two audio effects by Matteo Bassi. Explore the interfaces, compare macOS requirements, and find the download and installation guide for each plug-in.",
    requirements: "Apple silicon · VST3-compatible DAW",
    skip: "Skip to content", navigation: "Officina navigation", collection: "VST3 plug-ins",
    details: "Details & download", max: "Explore Max for Live", back: "Portfolio",
  },
  it: {
    locale: "it_IT", home: "/it/", homeLabel: "Matteo Bassi, pagina iniziale", languages: "Selezione lingua",
    title: "Officina — Plug-in VST3 gratuiti per Mac con Apple silicon",
    description: "Scopri quattro plug-in VST3 gratuiti di Matteo Bassi per Mac con Apple silicon. Confronta MANTICE, Dirama, Emberfield e Plateau, con download e istruzioni di installazione.",
    heading: "Plug‑in VST3 gratuiti per Mac",
    intro: "Due strumenti e due effetti audio di Matteo Bassi. Esplora le interfacce, confronta i requisiti di macOS e trova il download e le istruzioni per installare ogni plug-in.",
    requirements: "Apple silicon · DAW compatibile con VST3",
    skip: "Vai al contenuto", navigation: "Navigazione Officina", collection: "Plug-in VST3",
    details: "Dettagli e download", max: "Esplora Max for Live", back: "Portfolio",
  },
};

export function officinaCatalogMetadata(italian = false): Metadata {
  const lang = italian ? "it" : "en";
  const { title, description, locale } = copy[lang];
  const { src, width, height } = mantice.screenshot;
  const images = [{ url: `${site}/public${src}`, width, height, alt: mantice[lang].alt }];
  return {
    title,
    description,
    keywords: [],
    alternates: { canonical: officinaPaths[lang], languages: { ...officinaPaths, "x-default": officinaPaths.en } },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { type: "website", url: officinaPaths[lang], title, description, siteName: "Matteo Bassi / bassimat", locale, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function OfficinaCatalog({ italian = false }: { italian?: boolean }) {
  const lang = italian ? "it" : "en";
  const text = copy[lang];
  const url = site + officinaPaths[lang];
  const maxForLive = `${text.home}#max-for-live`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`, url, name: text.title, description: text.description, inLanguage: lang,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: entries.map(({ product }, index) => ({
        "@type": "ListItem", position: index + 1, name: `${product.name} VST3`, url: site + vst3Paths(product.slug)[lang],
      })),
    },
  };

  return (
    <div className="officina-catalog" lang={lang}>
      <link rel="stylesheet" href="/officina-catalog.css" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">{text.skip}</a>
      <header className="site-header">
        <a className="wordmark" href={text.home} aria-label={text.homeLabel}>
          <span className="wordmark-mark">MB</span><span className="wordmark-handle">/ bassimat</span>
        </a>
        <nav aria-label={text.navigation}>
          <a href="#vst3">{text.collection}</a>
          <a href={maxForLive}>Max for Live</a>
        </nav>
        <div className="language-switcher" aria-label={text.languages}>
          <a href={officinaPaths.en} hrefLang="en" lang="en" className={italian ? undefined : "active"} aria-current={italian ? undefined : "page"}>EN</a>
          <i aria-hidden="true">/</i>
          <a href={officinaPaths.it} hrefLang="it" lang="it" className={italian ? "active" : undefined} aria-current={italian ? "page" : undefined}>IT</a>
        </div>
      </header>
      <main id="main" className="officina-catalog-main">
        <div className="officina-catalog-intro">
          <div>
            <p className="officina-catalog-kicker">Officina</p>
            <h1>{text.heading}</h1>
          </div>
          <div className="officina-catalog-lead">
            <p>{text.intro}</p>
            <p className="officina-catalog-spec">{text.requirements}</p>
          </div>
        </div>
        <ul className="officina-catalog-grid" id="vst3" aria-label={text.collection}>
          {entries.map(({ product, ...localized }, index) => {
            const entry = localized[lang];
            const { src, width, height } = product.screenshot;
            const titleId = `${product.slug}-catalog-title`;
            return (
              <li key={product.slug}>
                <a className="officina-catalog-card" href={vst3Paths(product.slug)[lang]} aria-labelledby={titleId}>
                  <div className="officina-catalog-preview">
                    <img src={src} width={width} height={height} loading={index < 2 ? undefined : "lazy"} decoding="async" alt={product[lang].alt} />
                  </div>
                  <div className="officina-catalog-card-body">
                    <p className="officina-catalog-kicker">{entry.type}</p>
                    <h2 id={titleId}>{product.name} VST3</h2>
                    <p className="officina-catalog-summary">{entry.summary}</p>
                    <div className="officina-catalog-card-foot">
                      <span className="officina-catalog-spec">macOS {product.macos}+</span>
                      <span className="officina-catalog-action">{text.details} <span aria-hidden="true">↗</span></span>
                    </div>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </main>
      <footer>
        <p className="footer-name">Matteo Bassi <span>/ bassimat</span></p>
        <div className="footer-links">
          <a href={maxForLive}>{text.max} <span aria-hidden="true">↗</span></a>
          <a href={text.home}>{text.back} <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
