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
  const observed = new Set();
  let notify;
  const location = new URL(pagePath, "https://bassimatte.github.io");

  class Link {
    constructor(href, { card, placement = "instruments", download = false, checkout = false } = {}) {
      this.checkout = checkout;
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

    matches(selector) { return selector === '[data-support-checkout="paypal"]' && this.checkout; }
    hasAttribute(name) { return name === "download" && this.download; }
  }

  runInNewContext(analytics, {
    URL,
    Element: Link,
    IntersectionObserver: class {
      constructor(fn) { notify = fn; }
      observe(el) { observed.add(el); }
      unobserve(el) { observed.delete(el); }
    },
    window: { location, IntersectionObserver: true, umami: { track: (event, properties) => events.push([event, { ...properties }]) } },
    document: {
      addEventListener: (event, handler) => { handlers[event] = handler; },
      querySelectorAll: selector => selector.split(', ').map(x => ({ id: x.slice(1) })),
      getElementById: id => cards.get(id),
      createElement: () => ({ dataset: {}, addEventListener() {} }),
      head: { appendChild() {} },
    },
  });
  return {
    events,
    cards,
    view(id, ratio) {
      const target = Array.from(observed).find(e => e.id === id);
      if (target) notify([{ target, isIntersecting: true, intersectionRatio: ratio }]);
    },
    sample(detail) { handlers['portfolio:sample-started']({ detail }); },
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
      project, placement: "instruments", destination: "play",
    }]);
  }
  tracker.click("https://github.com/bassimatte/mantice");
  assert.deepEqual(tracker.events.pop(), ["portfolio_project_opened", {
    project: "mantice", placement: "instruments", destination: "source",
  }]);
  tracker.cards.set("mantice", { closest: () => ({ id: "mantice" }) });
  tracker.click("#mantice");
  assert.deepEqual(tracker.events, [["portfolio_project_opened", {
    project: "mantice", placement: "instruments", destination: "card",
  }]]);
});

test("tracks bilingual instrument downloads with the linked filename", () => {
  const english = loadTracker("/");
  english.click("https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Asteroidi-2.0-for-Max-for-Live.zip", {
    card: { getAttribute: () => "asteroidi-title" }, placement: "max-for-live",
  });
  assert.deepEqual(english.events, [["portfolio_download_clicked", {
    project: "asteroidi", placement: "max-for-live", file: "Asteroidi-2.0-for-Max-for-Live.zip",
  }]]);

  const italian = loadTracker("/it/");
  const context = { card: { id: "plateau-vst3" }, placement: "vst3", download: true };
  italian.click("/public/officina/Plateau%20source.zip?cache=2#files", context, 1);
  italian.click("/public/officina/Plateau%20source.zip?cache=2#files", context, 2);
  assert.deepEqual(italian.events, [["portfolio_download_clicked", {
    project: "plateau", placement: "vst3", file: "Plateau source.zip",
  }]]);
});

test("records a release page without counting a file download", () => {
  const tracker = loadTracker("/it");
  tracker.click("https://github.com/bassimatte/mantice-vst3/releases/latest");
  assert.deepEqual(tracker.events, [["portfolio_release_opened", {
    project: "mantice", placement: "instruments", package: "mantice-vst3",
  }]]);
});

test("keeps checkout intent without sending constant properties or the payment URL", () => {
  const tracker = loadTracker("/support/");
  tracker.click("https://www.paypal.com/example", { checkout: true });
  assert.deepEqual(tracker.events, [["portfolio_support_checkout_opened", {}]]);
});

test("records a visible section once and keeps sample attribution", () => {
  const tracker = loadTracker("/it/");
  tracker.view("contact", 0.1);
  assert.deepEqual(tracker.events, []);
  tracker.view("contact", 0.35);
  tracker.view("contact", 1);
  tracker.sample({project: "campana", sample: "bells"});
  assert.deepEqual(tracker.events, [
    ["portfolio_section_viewed_contact", {}],
    ["portfolio_sample_started", {project: "campana", sample: "bells"}],
  ]);
});
