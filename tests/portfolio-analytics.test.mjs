import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const analytics = await readFile(
  new URL("../public/analytics.js", import.meta.url),
  "utf8",
);

function loadTracker(pagePath) {
  const events = [];
  const handlers = {};
  const cards = new Map();
  const location = new URL(pagePath, "https://bassimatte.github.io");

  class Link {
    constructor(href, { card, placement = "instruments", download = false } = {}) {
      this.href = new URL(href, location).href;
      this.card = card;
      this.section = { id: placement };
      this.dataset = {};
      this.download = download;
    }

    closest(selector) {
      if (selector.startsWith("a[href]")) return this;
      if (selector === ".project-card, .officina-card") return this.card;
      if (selector === "section[id]") return this.section;
    }

    matches() { return false; }
    hasAttribute(name) { return name === "download" && this.download; }
  }

  runInNewContext(analytics, {
    URL,
    Element: Link,
    window: { location, umami: { track: (event, properties) => events.push([event, { ...properties }]) } },
    document: {
      addEventListener: (event, handler) => { handlers[event] = handler; },
      getElementById: id => cards.get(id),
      createElement: () => ({ dataset: {}, addEventListener() {} }),
      head: { appendChild() {} },
    },
  });
  return {
    events,
    cards,
    click(href, context, button = 0) {
      handlers[button === 0 ? "click" : "auxclick"]({ target: new Link(href, context), button });
    },
  };
}

test("keeps instrument play and source actions and tracks a jump to an instrument card", () => {
  const tracker = loadTracker("/");
  for (const project of ["mantice", "glorb", "campana", "maresono", "filigrana"]) {
    tracker.click(`/${project}/`);
    assert.deepEqual(tracker.events.pop(), ["portfolio_project_opened", {
      project, placement: "instruments", language: "en", destination: "play",
    }]);
  }
  tracker.click("https://github.com/bassimatte/mantice");
  assert.deepEqual(tracker.events.pop(), ["portfolio_project_opened", {
    project: "mantice", placement: "instruments", language: "en", destination: "source",
  }]);
  tracker.cards.set("mantice", { closest: () => ({ id: "mantice" }) });
  tracker.click("#mantice");
  assert.deepEqual(tracker.events, [["portfolio_project_opened", {
    project: "mantice", placement: "instruments", language: "en", destination: "card",
  }]]);
});

test("tracks bilingual instrument downloads with the linked filename", () => {
  const english = loadTracker("/");
  english.click("https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Asteroidi-2.0-for-Max-for-Live.zip", {
    card: { getAttribute: () => "asteroidi-title" }, placement: "max-for-live",
  });
  assert.deepEqual(english.events, [["portfolio_download_clicked", {
    project: "asteroidi", placement: "max-for-live", language: "en", file: "Asteroidi-2.0-for-Max-for-Live.zip",
  }]]);

  const italian = loadTracker("/it/");
  const context = { card: { id: "plateau-vst3" }, placement: "vst3", download: true };
  italian.click("/public/officina/Plateau%20source.zip?cache=2#files", context, 1);
  italian.click("/public/officina/Plateau%20source.zip?cache=2#files", context, 2);
  assert.deepEqual(italian.events, [["portfolio_download_clicked", {
    project: "plateau", placement: "vst3", language: "it", file: "Plateau source.zip",
  }]]);
});

test("records a release page without counting a file download", () => {
  const tracker = loadTracker("/it");
  tracker.click("https://github.com/bassimatte/mantice-vst3/releases/latest");
  assert.deepEqual(tracker.events, [["portfolio_release_opened", {
    project: "mantice", placement: "instruments", language: "it", package: "mantice-vst3",
  }]]);
});

test("tracks PayPal checkout intent without collecting amount or identity", () => {
  assert.match(analytics, /support_checkout_opened/);
  assert.match(analytics, /provider:\s*'paypal'/);
  assert.match(analytics, /cadence:\s*'one_time'/);
  assert.match(analytics, /source:\s*'support_page'/);
  assert.doesNotMatch(analytics, /support_checkout_opened[\s\S]{0,180}(amount|email|name):/);
});
