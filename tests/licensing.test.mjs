import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const index = read("public/licenses.html");

test("license index has working local targets and keeps older distribution terms separate", () => {
  for (const [, href] of index.matchAll(/href="([^"]+)"/g)) {
    if (/^(https:|\/|#)/.test(href)) continue;
    assert.ok(existsSync(new URL("../public/" + href, import.meta.url)), href);
  }
  assert.match(read("public/bassimat-license-1.1.txt"), /^Bassimat Software License\nVersion 1\.1/);
  for (const name of ["Asteroidi-classic", "Asteroidi-2.0", "Genesi", "Emberfield"]) {
    assert.equal(index.split(name + "-bsl-1.1.zip").length, 3);
  }
  for (const text of ["Dirama 0.9.85", "Emberfield 1.0.0", "GPL-3.0-or-later", "MIT", "Plateau-1.3.0-source.zip"]) {
    assert.ok(index.includes(text), text);
  }
});
for (const [locale, prefix] of [["en", ""], ["it", "it/"]]) {
  test(locale + " portfolio links to applicable terms in both builds", () => {
    assert.ok(index.includes('id="' + locale + '"'));
    const html = read(prefix + "index.html");
    const app = read("app/" + prefix + "page.tsx");
    assert.ok(html.includes('/public/licenses.html#' + locale));
    assert.ok(app.includes('/licenses.html#' + locale));
    for (const source of [html, read("app/officina-section.tsx")]) {
      for (const file of ["Asteroidi-2.0-bsl-1.1.zip", "Genesi-bsl-1.1.zip", "LICENSE-BASSIMAT.md"]) {
        assert.ok(source.includes(file), file);
      }
    }
    for (const source of [app, html, read(prefix + "support/index.html"), read("app/" + prefix + "support/page.tsx")]) {
      assert.doesNotMatch(source, /open[- ]source/i);
    }
  });
}
