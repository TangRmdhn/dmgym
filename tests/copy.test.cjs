const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");

const read = (name) =>
  fs.readFileSync(new URL(`../${name}`, `file://${__filename}`), "utf8");

const UI_SOURCES = ["index.html", "app.js", "assets/asset-preview.html"];

// Glyph ranges that read as emoji, dingbats, geometric shapes or arrows.
// A `·` separator, hyphen and plain punctuation stay allowed.
const BANNED_GLYPHS =
  /[\u2013\u2014\u2015\u2190-\u21FF\u25A0-\u25FF\u2600-\u27BF\u2B00-\u2BFF\u3000\uFE0F\uFF0B\p{Extended_Pictographic}]/gu;

test("UI copy has no em dash, en dash, ideographic space or glyph icons", () => {
  const offenders = [];
  for (const name of UI_SOURCES) {
    const source = read(name);
    for (const match of source.matchAll(BANNED_GLYPHS)) {
      const before = source.slice(Math.max(0, match.index - 30), match.index);
      offenders.push(`${name}: "${match[0]}" near ...${before}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("legacy design directions point to current Ink and Steel rules", () => {
  const source = read("design-directions.md");
  assert.match(source, /historis/i);
  assert.match(source, /Ink & Steel/);
  assert.match(source, /`DESIGN\.md`/);
});

test("aria-hidden nodes contain no text glyphs", () => {
  const offenders = [];
  for (const name of ["index.html", "assets/asset-preview.html"]) {
    const source = read(name);
    for (const match of source.matchAll(/aria-hidden="true"[^>]*>([^<]+)</g)) {
      const text = match[1].trim();
      if (text) offenders.push(`${name}: aria-hidden text "${text}"`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("every icon reference resolves to an inline sprite symbol", () => {
  for (const name of ["index.html", "assets/asset-preview.html"]) {
    const source = read(name);
    const symbols = new Set(
      [...source.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]),
    );
    assert.ok(symbols.size > 20, `${name} should inline the icon sprite`);
    const missing = [...source.matchAll(/<use href="#([^"]+)"/g)]
      .map((match) => match[1])
      .filter((id) => !symbols.has(id));
    assert.deepEqual(missing, [], `${name} has unresolved icons`);
  }
});

test("standalone and inline icon sprites stay in sync", () => {
  const inline = read("index.html");
  const standalone = read("assets/icons.svg");
  const symbols = (source) =>
    new Map(
      [...source.matchAll(/<symbol id="([^"]+)"[^>]*>[\s\S]*?<\/symbol>/g)]
        .map((match) => [match[1], match[0]])
        .sort(([left], [right]) => left.localeCompare(right)),
    );
  assert.deepEqual(symbols(standalone), symbols(inline));
  assert.deepEqual(symbols(read("assets/asset-preview.html")), symbols(inline));
});

test("UI asset catalog resolves every icon in its inline sprite", () => {
  const source = read("assets/asset-preview.html");
  const symbols = new Set(
    [...source.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]),
  );
  const missing = [...source.matchAll(/<use href="#([^"]+)"/g)]
    .map((match) => match[1])
    .filter((id) => !symbols.has(id));
  assert.deepEqual(missing, []);
});

test("app.js icon helpers only reference existing sprite symbols", () => {
  const html = read("index.html");
  const js = read("app.js");
  const symbols = new Set(
    [...html.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]),
  );
  const used = new Set(
    [...js.matchAll(/["'](icon-[a-z-]+)["']/g)].map((match) => match[1]),
  );
  const missing = [...used].filter((id) => !symbols.has(id));
  assert.deepEqual(missing, []);
});
