import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import "../../guides/library.css";

export const metadata: Metadata = {
  title: "Support my work · Matteo Bassi",
  description: "I make these instruments available for free. If you enjoy using them, you can help me cover hosting costs and keep developing them.",
  alternates: {
    canonical: "/support/",
    languages: { en: "/support/", it: "/it/support/", "x-default": "/support/" },
  },
  openGraph: {
    title: "Support my work · Matteo Bassi",
    description: "I make these instruments available for free. If you enjoy using them, you can help me cover hosting costs and keep developing them.",
    url: "/support/",
  },
};

export default function SupportPage() {
  return (
    <div lang="en">
      <link rel="stylesheet" href="/support.css" precedence="default" />
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader path="/support/" />
      <div className="guide-library">
        <main id="main">
          <small>Matteo Bassi / bassimat</small>
          <h1>Support my work</h1>
          <p className="lead">I make these instruments available for free. If you enjoy using them, you can help me cover hosting costs and keep developing them.</p>
          <div className="support-payment" aria-labelledby="support-amount-title">
              <p className="support-payment-label" id="support-amount-title">Choose a one-time amount</p>
              <div className="support-amounts">
                <a className="support-amount-option" href="https://www.paypal.com/ncp/payment/XBB3GTVW4A4HJ" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="€3 support through PayPal; opens secure checkout in a new tab"><strong>€3</strong></a>
                <a className="support-amount-option recommended" href="https://www.paypal.com/ncp/payment/MG75SFMPNTJ2N" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="€5 support through PayPal; opens secure checkout in a new tab"><strong>€5</strong><span>Suggested</span></a>
                <a className="support-amount-option" href="https://www.paypal.com/ncp/payment/2G57DWHR2MTXN" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="€10 support through PayPal; opens secure checkout in a new tab"><strong>€10</strong></a>
                <a className="support-amount-option" href="https://www.paypal.com/ncp/payment/S25UZZ2UC3JZQ" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="€20 support through PayPal; opens secure checkout in a new tab"><strong>€20</strong></a>
                <a className="support-amount-option custom" href="https://www.paypal.com/ncp/payment/LXKTGLVEJRMR8" target="_blank" rel="noreferrer" data-support-checkout="paypal" aria-label="Custom support through PayPal; opens secure checkout in a new tab"><strong>Custom</strong></a>
              </div>
              <p className="support-provider-note">PayPal opens in a new tab. You can pay with PayPal, a card or a digital wallet, depending on your device and country. I never see your payment details.</p>
          </div>
          <p>Contributing is optional. You can use every feature for free, without ads. Each project has its own licence.</p>
          <nav aria-label="Explore">
            <a href="/#instruments">Explore the instruments</a>
            <a href="/#about">About me</a>
            <a href="/#contact">Contact</a>
          </nav>
        </main>
        <footer>
          <a href="/">Matteo Bassi</a>
          <a href="/guides/">All guides</a>
          <a href="/officina/">VST3 catalog</a>
          <a href="/#contact">Contact</a>
          <p>© 2026 Matteo Bassi / bassimat. Original site content: all rights reserved unless separately licensed.</p>
        </footer>
      </div>
    </div>
  );
}
