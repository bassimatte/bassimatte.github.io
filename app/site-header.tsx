import navigation from "../scripts/site-navigation.json";

export function SiteHeader({ italian = false, path = "/" }: { italian?: boolean; path?: string }) {
  const home = italian ? "/it/" : "/";
  const homePage = path === "/";
  const navigationLabel = italian ? "Navigazione principale" : "Primary navigation";
  const navigationLinks = Object.entries(navigation[italian ? "it" : "en"]).map(([href, label]) => (
    <a key={href} href={!homePage && href.startsWith("#") ? home + href : href}>{label}</a>
  ));

  return (
    <>
      <link rel="stylesheet" href="/site-navigation.css?v=portfolio-layout" precedence="default" />
      <header className="site-header portfolio-header">
        <a className="wordmark" href={homePage ? "#top" : home} aria-label={italian ? "Matteo Bassi, pagina iniziale" : "Matteo Bassi, home"}>
          <span className="wordmark-mark">MB</span><span className="wordmark-handle">/ bassimat</span>
        </a>
        <nav className="portfolio-desktop-nav" aria-label={navigationLabel}>{navigationLinks}</nav>
        <details className="portfolio-mobile-menu">
          <summary>Menu <span aria-hidden="true" /></summary>
          <nav className="portfolio-mobile-nav" aria-label={navigationLabel}>{navigationLinks}</nav>
        </details>
        <div className="language-switcher" aria-label={italian ? "Selezione lingua" : "Language selection"}>
          <a className={italian ? undefined : "active"} href={path} hrefLang="en" lang="en" aria-label="English" aria-current={italian ? undefined : "page"}>EN</a>
          <i aria-hidden="true">/</i>
          <a className={italian ? "active" : undefined} href={"/it" + path} hrefLang="it" lang="it" aria-label="Italiano" aria-current={italian ? "page" : undefined}>IT</a>
        </div>
      </header>
      <script src="/home-navigation.js?v=site-header" defer />
    </>
  );
}
