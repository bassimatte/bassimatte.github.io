export function HomeHeader({ italian = false }: { italian?: boolean }) {
  const links = [
    { href: "#instruments", label: italian ? "Strumenti" : "Instruments" },
    { href: "#officina", label: "Officina · Plug-ins" },
    { href: "/guides/", label: italian ? "Guide (EN)" : "Guides" },
    { href: "#aliseo", label: "Aliseo" },
    { href: "#sound-studies", label: italian ? "Suoni" : "Sounds" },
    { href: "#about", label: italian ? "Chi sono" : "About" },
    { href: italian ? "/it/support/" : "/support/", label: italian ? "Sostieni" : "Support" },
    { href: "#contact", label: italian ? "Contatti" : "Contact" },
  ];
  const navigationLabel = italian ? "Navigazione principale" : "Primary navigation";
  const navigationLinks = links.map(({ href, label }) => <a key={href} href={href}>{label}</a>);

  return (
    <>
      <header className="site-header home-header">
        <a className="wordmark" href="#top" aria-label={italian ? "Matteo Bassi, pagina iniziale" : "Matteo Bassi, home"}>
          <span className="wordmark-mark">MB</span><span className="wordmark-handle">/ bassimat</span>
        </a>
        <nav className="home-desktop-nav" aria-label={navigationLabel}>{navigationLinks}</nav>
        <details className="home-mobile-menu">
          <summary>Menu <span aria-hidden="true" /></summary>
          <nav className="home-mobile-nav" aria-label={navigationLabel}>{navigationLinks}</nav>
        </details>
        <div className="language-switcher" aria-label={italian ? "Selezione lingua" : "Language selection"}>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- A language switch loads a fresh document for the page scripts. */}
          <a className={italian ? undefined : "active"} href="/" lang="en" aria-label="English" aria-current={italian ? undefined : "page"}>EN</a>
          <i aria-hidden="true">/</i>
          <a className={italian ? "active" : undefined} href="/it/" lang="it" aria-label="Italiano" aria-current={italian ? "page" : undefined}>IT</a>
        </div>
      </header>
      <script src="/home-navigation.js" defer />
    </>
  );
}
