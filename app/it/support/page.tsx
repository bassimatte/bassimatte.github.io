import type { Metadata } from "next";
import "@/guides/library.css";
import "@/public/site-navigation.css";
import "@/public/support.css";

export const metadata: Metadata = {
  title: "Sostieni il mio lavoro · Matteo Bassi",
  description: "Ho scelto di offrire questi strumenti gratuitamente. Se ti piace usarli, puoi aiutarmi a coprire i costi di hosting e a continuare a svilupparli.",
  alternates: {
    canonical: "/it/support/",
    languages: { en: "/support/", it: "/it/support/", "x-default": "/support/" },
  },
  openGraph: {
    title: "Sostieni il mio lavoro · Matteo Bassi",
    description: "Ho scelto di offrire questi strumenti gratuitamente. Se ti piace usarli, puoi aiutarmi a coprire i costi di hosting e a continuare a svilupparli.",
    url: "/it/support/",
  },
};

export default function SupportPage() {
  return (
    <div lang="it">
      <script src="/home-navigation.js" defer />
      <a className="skip-link" href="#main">Vai al contenuto</a>
      <header className="site-header portfolio-header">
        <a className="wordmark" href="/it/" aria-label="Matteo Bassi, pagina iniziale">
          <span className="wordmark-mark">MB</span><span className="wordmark-handle">/ bassimat</span>
        </a>
        <nav className="portfolio-desktop-nav" aria-label="Navigazione principale">
          <a href="/it/#instruments">Strumenti nel Browser</a>
          <a href="/it/#officina">VST3 &amp; Max for Live</a>
          <a href="/it/#listen">Ascolta</a>
          <a href="/it/#aliseo">Aliseo</a>
        </nav>
        <details className="portfolio-mobile-menu">
          <summary>Menu <span aria-hidden="true"></span></summary>
          <nav className="portfolio-mobile-nav" aria-label="Navigazione principale">
            <a href="/it/#instruments">Strumenti nel Browser</a>
            <a href="/it/#officina">VST3 &amp; Max for Live</a>
            <a href="/it/#listen">Ascolta</a>
            <a href="/it/#aliseo">Aliseo</a>
          </nav>
        </details>
        <div className="language-switcher" aria-label="Selezione lingua">
          <a href="/support/" hrefLang="en" lang="en" aria-label="English">EN</a>
          <i aria-hidden="true">/</i>
          <a href="/it/support/" hrefLang="it" lang="it" aria-label="Italiano" className="active" aria-current="page">IT</a>
        </div>
      </header>
      <div className="guide-library">
        <main id="main">
          <small>Matteo Bassi / bassimat</small>
          <h1>Sostieni il mio lavoro</h1>
          <p className="lead">Ho scelto di offrire questi strumenti gratuitamente. Se ti piace usarli, puoi aiutarmi a coprire i costi di hosting e a continuare a svilupparli.</p>
          <div className="support-payment" aria-labelledby="support-amount-title">
              <p className="support-payment-label" id="support-amount-title">Scegli un importo una tantum</p>
              <div className="support-amounts">
                <a className="support-amount-option" href="https://www.paypal.com/ncp/payment/XBB3GTVW4A4HJ" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="Sostegno di €3 tramite PayPal; apre il pagamento sicuro in una nuova scheda"><strong>€3</strong></a>
                <a className="support-amount-option recommended" href="https://www.paypal.com/ncp/payment/MG75SFMPNTJ2N" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="Sostegno di €5 tramite PayPal; apre il pagamento sicuro in una nuova scheda"><strong>€5</strong><span>Consigliato</span></a>
                <a className="support-amount-option" href="https://www.paypal.com/ncp/payment/2G57DWHR2MTXN" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="Sostegno di €10 tramite PayPal; apre il pagamento sicuro in una nuova scheda"><strong>€10</strong></a>
                <a className="support-amount-option" href="https://www.paypal.com/ncp/payment/S25UZZ2UC3JZQ" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="Sostegno di €20 tramite PayPal; apre il pagamento sicuro in una nuova scheda"><strong>€20</strong></a>
                <a className="support-amount-option custom" href="https://www.paypal.com/ncp/payment/LXKTGLVEJRMR8" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="Sostegno personalizzato tramite PayPal; apre il pagamento sicuro in una nuova scheda"><strong>Altro</strong></a>
              </div>
              <p className="support-provider-note">PayPal si apre in una nuova scheda. Puoi pagare con PayPal, carta o portafoglio digitale, a seconda del dispositivo e del Paese. Non ricevo i tuoi dati di pagamento.</p>
          </div>
          <p>Il contributo è facoltativo. Puoi usare tutte le funzioni gratuitamente e senza pubblicità. Ogni progetto ha la sua licenza.</p>
          <nav aria-label="Esplora">
            <a href="/it/#instruments">Esplora gli strumenti</a>
            <a href="/it/#about">Chi sono</a>
            <a href="/it/#contact">Contatti</a>
          </nav>
        </main>
        <footer>
          <a href="/it/">Matteo Bassi</a>
          <a href="/guides/">Tutte le guide (EN)</a>
          <a href="/it/officina/">Catalogo VST3</a>
          <a href="/it/#contact">Contatti</a>
          <p>© 2026 Matteo Bassi / bassimat. Contenuti originali: tutti i diritti riservati, salvo licenze specifiche.</p>
        </footer>
      </div>
    </div>
  );
}
