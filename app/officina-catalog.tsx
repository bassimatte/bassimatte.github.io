import type { Metadata } from "next";
import { mantice } from "./mantice-vst3-page";
import { dirama, emberfield, plateau } from "./officina-vst3-products";
import { officinaPaths, vst3Paths } from "./vst3-product-page";
import { SiteHeader } from "./site-header";

const site = "https://bassimatte.github.io";
const entries = [
  {
    product: mantice,
    en: { type: "Ambient drone synthesizer", summary: "Hold one note and listen to the drone change. Mix FM, subtractive, granular and wavetable sounds." },
    it: { type: "Sintetizzatore per droni ambient", summary: "Tieni premuta una nota e ascolta come cambia il drone. Combina suoni FM, sottrattivi, granulari e wavetable." },
  },
  {
    product: dirama,
    en: { type: "Layered sample instrument", summary: "Play up to four recordings with one key. Choose a different sound engine for each layer." },
    it: { type: "Campionatore multistrato", summary: "Suona fino a quattro registrazioni con un solo tasto. Scegli un motore sonoro diverso per ogni campione." },
  },
  {
    product: emberfield,
    en: { type: "Stereo spectral delay", summary: "Set different delay times for low and high frequencies. Use Freeze to keep the echoes going." },
    it: { type: "Delay spettrale stereo", summary: "Imposta tempi di ritardo diversi per le frequenze alte e basse. Usa Freeze per far durare gli echi." },
  },
  {
    product: plateau,
    en: { type: "Stereo plate reverb", summary: "Try five types of reverb. The graph shows how long low and high frequencies ring out." },
    it: { type: "Riverbero stereo a piastra", summary: "Prova cinque tipi di riverbero. Il grafico mostra quanto durano le frequenze basse e alte." },
  },
];

const copy = {
  en: {
    locale: "en_US", home: "/",
    title: "Free VST3 Plug-ins for Apple Silicon Mac",
    description: "Explore four free VST3 plug-ins by Matteo Bassi for Apple silicon Mac. Compare MANTICE, Dirama, Emberfield, and Plateau and find their downloads and installation guides.",
    heading: "Free VST3 plug‑ins for Mac",
    intro: "I made two instruments and two effects for Mac. Check the macOS version on each card before you download a plug-in.",
    requirements: "Apple silicon · VST3-compatible DAW",
    skip: "Skip to content", navigation: "VST3 catalog navigation", collection: "VST3 plug-ins",
    details: "Details & download", max: "Explore Max for Live", back: "Portfolio",
  },
  it: {
    locale: "it_IT", home: "/it/",
    title: "Plug-in VST3 gratuiti per Mac con Apple silicon",
    description: "Scopri quattro plug-in VST3 gratuiti di Matteo Bassi per Mac con Apple silicon. Confronta MANTICE, Dirama, Emberfield e Plateau, con download e istruzioni di installazione.",
    heading: "Plug‑in VST3 gratuiti per Mac",
    intro: "Ho creato due strumenti e due effetti per Mac. Prima di scaricare un plug-in, controlla la versione di macOS indicata sulla scheda.",
    requirements: "Apple silicon · DAW compatibile con VST3",
    skip: "Vai al contenuto", navigation: "Navigazione del catalogo VST3", collection: "Plug-in VST3",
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
      <SiteHeader italian={italian} path={officinaPaths.en} />
      <nav className="page-section-nav" aria-label={text.navigation}>
        <a href="#vst3">{text.collection}</a>
        <a href={maxForLive}>Max for Live</a>
      </nav>
      <main id="main" className="officina-catalog-main">
        <div className="officina-catalog-intro">
          <div>
            <p className="officina-catalog-kicker">{italian ? "Catalogo VST3" : "VST3 catalog"}</p>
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
          <a href="/guides/" hrefLang="en">{italian ? "Tutte le guide (EN)" : "All guides"}</a>
          <a href={maxForLive}>{text.max} <span aria-hidden="true">↗</span></a>
          <a href={text.home}>{text.back} <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
