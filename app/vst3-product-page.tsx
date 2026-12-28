import type { Metadata } from "next";

const site = "https://bassimatte.github.io";

type Resource = { href: string; label: string };

type ProductCopy = {
  title: string;
  description: string;
  subtitle: string;
  intro: string;
  alt: string;
  caption: string;
  features: ReadonlyArray<readonly [string, string]>;
  setup: string;
  playback: string;
  licenseTitle: string;
  licenseText: string;
  resources: readonly Resource[];
  release?: Resource;
  guide?: Resource;
  related?: Resource;
};

export type Vst3Product = {
  slug: string;
  name: string;
  bundle: string;
  version: string;
  macos: number;
  megabytes: number;
  download: string;
  license: string;
  screenshot: { src: string; width: number; height: number; light?: string };
  en: ProductCopy;
  it: ProductCopy;
};

const labels = {
  en: {
    locale: "en_US", home: "/", homeLabel: "Matteo Bassi, home", languages: "Language selection",
    skip: "Skip to content", navigation: "navigation", features: "Features", install: "Installation",
    download: "Download VST3", host: "VST3 host", light: "View Light theme", back: "Officina VST3 catalog",
    quit: "Quit your DAW, download the ZIP, and extract", copy: "Copy", to: "to",
    folder: "Create the folder if needed.", signing: "The bundle is signed ad hoc. macOS may display a security warning.",
  },
  it: {
    locale: "it_IT", home: "/it/", homeLabel: "Matteo Bassi, pagina iniziale", languages: "Selezione lingua",
    skip: "Vai al contenuto", navigation: "Navigazione", features: "Funzionalità", install: "Installazione",
    download: "Scarica VST3", host: "Host VST3", light: "Vedi tema chiaro", back: "Catalogo Officina VST3",
    quit: "Chiudi la DAW, scarica il file ZIP ed estrai", copy: "Copia", to: "in",
    folder: "Crea la cartella se necessario.", signing: "Il plug-in ha una firma ad hoc. macOS potrebbe mostrare un avviso di sicurezza.",
  },
};

export const officinaPaths = { en: "/officina/", it: "/it/officina/" };

export function vst3Paths(slug: string) {
  return { en: `${officinaPaths.en}${slug}-vst3/`, it: `${officinaPaths.it}${slug}-vst3/` };
}

function publicUrl(href: string) {
  return href.startsWith("/") ? `${site}/public${href}` : href;
}

export function vst3Metadata(product: Vst3Product, italian = false): Metadata {
  const lang = italian ? "it" : "en";
  const pages = vst3Paths(product.slug);
  const { title, description, alt } = product[lang];
  const { src, width, height } = product.screenshot;
  const images = [{ url: publicUrl(src), width, height, alt }];
  return {
    title,
    description,
    keywords: [],
    alternates: { canonical: pages[lang], languages: { ...pages, "x-default": pages.en } },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website", url: pages[lang], title, description,
      siteName: "Matteo Bassi / bassimat", locale: labels[lang].locale, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Vst3ProductPage({ product, italian = false }: { product: Vst3Product; italian?: boolean }) {
  const lang = italian ? "it" : "en";
  const copy = product[lang];
  const ui = labels[lang];
  const pages = vst3Paths(product.slug);
  const name = `${product.name} VST3`;
  const productUrl = site + pages.en;
  const pageUrl = site + pages[lang];
  const productId = `${productUrl}#software`;
  const downloadUrl = publicUrl(product.download);
  const packageSize = new Intl.NumberFormat(lang).format(product.megabytes);
  const { src, light, width, height } = product.screenshot;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: copy.title,
        description: copy.description, inLanguage: lang, mainEntity: { "@id": productId },
      },
      {
        "@type": "SoftwareApplication", "@id": productId, name, url: productUrl,
        description: copy.description, applicationCategory: "MultimediaApplication",
        operatingSystem: `macOS ${product.macos} or later`, processorRequirements: "Apple silicon",
        softwareRequirements: "VST3-compatible DAW", softwareVersion: product.version,
        isAccessibleForFree: true, downloadUrl, license: publicUrl(product.license), screenshot: publicUrl(src),
        offers: { "@type": "Offer", price: 0, priceCurrency: "EUR", url: downloadUrl },
        creator: { "@type": "Person", "@id": `${site}/#person`, name: "Matteo Bassi", url: `${site}/` },
      },
    ],
  };

  return (
    <div className="mantice-product" lang={lang}>
      <link rel="stylesheet" href="/mantice-vst3.css" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">{ui.skip}</a>
      <header className="site-header">
        <a className="wordmark" href={ui.home} aria-label={ui.homeLabel}>
          <span className="wordmark-mark">MB</span><span className="wordmark-handle">/ bassimat</span>
        </a>
        <nav aria-label={italian ? `${ui.navigation} ${name}` : `${name} ${ui.navigation}`}>
          <a href="#features">{ui.features}</a>
          <a href="#installation">{ui.install}</a>
          <a href={officinaPaths[lang]}>Officina</a>
        </nav>
        <div className="language-switcher" aria-label={ui.languages}>
          <a href={pages.en} hrefLang="en" lang="en" className={italian ? undefined : "active"} aria-current={italian ? undefined : "page"}>EN</a>
          <i aria-hidden="true">/</i>
          <a href={pages.it} hrefLang="it" lang="it" className={italian ? "active" : undefined} aria-current={italian ? "page" : undefined}>IT</a>
        </div>
      </header>
      <main id="main" data-portfolio-project={product.slug}>
        <section className="mantice-hero" id={`${product.slug}-vst3`} aria-labelledby={`${product.slug}-title`}>
          <div className="mantice-intro">
            <p className="mantice-byline">{copy.subtitle} · Matteo Bassi</p>
            <h1 id={`${product.slug}-title`}>{name}</h1>
            <p className="mantice-lead">{copy.intro}</p>
            <div className="mantice-actions">
              <a className="button button-primary" href={product.download} download={product.download.startsWith("/") ? true : undefined}>{ui.download} <span aria-hidden="true">↓</span></a>
              <a className="mantice-link" href="#installation">{ui.install} <span aria-hidden="true">↓</span></a>
            </div>
            <p className="mantice-spec">macOS {product.macos}+ · Apple silicon · {ui.host}</p>
            <p className="mantice-spec">v{product.version} · ZIP · {packageSize} MB{copy.release && <> · <a className="mantice-link" href={copy.release.href}>{copy.release.label}</a></>}</p>
          </div>
          <figure className="mantice-preview">
            <a href={src}><img src={src} alt={copy.alt} width={width} height={height} fetchPriority="high" decoding="async" /></a>
            <figcaption>{copy.caption}{light && <> <a className="mantice-link" href={light}>{ui.light} <span aria-hidden="true">↗</span></a></>}</figcaption>
          </figure>
        </section>
        <section className="mantice-section" id="features" aria-labelledby="features-title">
          <h2 id="features-title">{ui.features}</h2>
          <div className="mantice-features">
            {copy.features.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </section>
        <section className="mantice-section mantice-install" id="installation" aria-labelledby="installation-title">
          <h2 id="installation-title">{italian ? "Installa" : "Install"} {name}</h2>
          <div>
            <ol>
              <li>{ui.quit} {product.bundle}.</li>
              <li>{ui.copy} {product.bundle} {ui.to} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {ui.folder}</li>
              <li>{copy.setup}</li>
            </ol>
            <p>{copy.playback}</p>
            <p className="mantice-note">{ui.signing}</p>
            {copy.guide && <a className="mantice-link" href={copy.guide.href}>{copy.guide.label} <span aria-hidden="true">↗</span></a>}
          </div>
        </section>
        <section className="mantice-section mantice-install" id="license" aria-labelledby="license-title">
          <h2 id="license-title">{copy.licenseTitle}</h2>
          <div>
            <p>{copy.licenseText}</p>
            <ul className="mantice-resources">
              {copy.resources.map(({ href, label }) => (
                <li key={href}><a className="mantice-link" href={href}>{label} <span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer>
        <p className="footer-name">Matteo Bassi <span>/ bassimat</span></p>
        <div className="footer-links">
          {copy.related && <a href={copy.related.href}>{copy.related.label} <span aria-hidden="true">↗</span></a>}
          <a href={officinaPaths[lang]}>{ui.back} <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
