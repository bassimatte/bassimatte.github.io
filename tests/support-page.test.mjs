import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const [english, italian, home, homeItalian, sitemap, staticEnglish, staticItalian, staticHome, staticHomeItalian, staticSitemap] = await Promise.all([
  readFile(new URL("../app/support/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/it/support/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/it/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8"),
  readFile(new URL("../support/index.html", import.meta.url), "utf8"),
  readFile(new URL("../it/support/index.html", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../it/index.html", import.meta.url), "utf8"),
  readFile(new URL("../sitemap.xml", import.meta.url), "utf8"),
]);

test("GitHub Pages publishes the support routes and navigation", () => {
  assert.match(staticEnglish, /<h1>Support my work<\/h1>/);
  assert.match(staticItalian, /<h1>Sostieni il mio lavoro<\/h1>/);
  for (const page of [staticEnglish, staticItalian]) {
    assert.match(page, /portfolio-mobile-menu/);
    assert.match(page, /home-navigation.js/);
    assert.equal(page.match(/data-support-checkout="paypal"/g).length, 5);
  }
  assert.match(staticHome, /href="\/support\/">Support/);
  assert.match(staticHomeItalian, /href="\/it\/support\/">Sostieni/);
  assert.match(staticSitemap, /https:\/\/bassimatte\.github\.io\/support\//);
  assert.match(staticSitemap, /https:\/\/bassimatte\.github\.io\/it\/support\//);
});

test("both implementations explain voluntary support and hosting costs", () => {
  for (const page of [english, staticEnglish]) {
    assert.match(page, /Contributing is optional/);
    assert.match(page, /every feature for free, without ads/);
    assert.match(page, /hosting costs/);
    assert.match(page, /I never see your payment details/);
  }
  for (const page of [italian, staticItalian]) {
    assert.match(page, /Il contributo è facoltativo/);
    assert.match(page, /tutte le funzioni gratuitamente e senza pubblicità/);
    assert.match(page, /costi di hosting/);
    assert.match(page, /Non ricevo i tuoi dati di pagamento/);
  }
});

test("support destination is stable, bilingual and discoverable", () => {
  assert.match(home, /href="\/support\/"/);
  assert.match(homeItalian, /href="\/it\/support\/"/);
  assert.match(english, /<SiteHeader path="\/support\/" \/>/);
  assert.match(staticEnglish, /href="\/it\/support\/"/);
  assert.match(italian, /<SiteHeader path="\/support\/" italian \/>/);
  assert.match(staticItalian, /href="\/support\/"/);
  assert.match(sitemap, /https:\/\/bassimatte\.github\.io\/support\//);
  assert.match(sitemap, /https:\/\/bassimatte\.github\.io\/it\/support\//);
});

test("support pages offer verified PayPal amounts without handling payment credentials", () => {
  const links = {
    "3": "XBB3GTVW4A4HJ",
    "5": "MG75SFMPNTJ2N",
    "10": "2G57DWHR2MTXN",
    "20": "S25UZZ2UC3JZQ",
    custom: "LXKTGLVEJRMR8",
  };
  for (const id of Object.values(links)) {
    assert.ok(staticEnglish.includes(`https://www.paypal.com/ncp/payment/${id}`));
    assert.ok(staticItalian.includes(`https://www.paypal.com/ncp/payment/${id}`));
    assert.match(english, new RegExp(`paypal\\.com/ncp/payment/${id}`));
    assert.match(italian, new RegExp(`paypal\\.com/ncp/payment/${id}`));
  }
  assert.match(english, /Suggested/);
  assert.match(italian, /Consigliato/);
  assert.doesNotMatch(english, /client.secret|data-email-link/i);
  assert.doesNotMatch(italian, /client.secret|data-email-link/i);
});
