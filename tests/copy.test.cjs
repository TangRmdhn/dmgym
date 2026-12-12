const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");

const read = (name) =>
  fs.readFileSync(new URL(`../${name}`, `file://${__filename}`), "utf8");

const UI_SOURCES = [
  "index.html",
  "src/App.jsx",
  "src/views.jsx",
  "src/icons.jsx",
];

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

test("historical design directions point to current Ink and Steel rules", () => {
  const source = read("design-directions.md");
  assert.match(source, /historis/i);
  assert.match(source, /Ink & Steel/);
  assert.match(source, /`DESIGN\.md`/);
});

test("aria-hidden nodes contain no text glyphs", () => {
  for (const name of ["src/App.jsx", "src/views.jsx", "src/icons.jsx"]) {
    const source = read(name);
    assert.doesNotMatch(source, /aria-hidden="true"[^>]*>\s*[^<{\s]/);
  }
  assert.match(read("src/icons.jsx"), /aria-hidden="true"/);
});

test("standalone icon sprite and React icon map stay in sync", () => {
  const standalone = read("assets/icons.svg");
  const reactIcons = read("src/icons.jsx");
  const names = (source, pattern) =>
    [...source.matchAll(pattern)].map((match) => match[1]).sort();
  assert.deepEqual(
    names(standalone, /<symbol id="([^"]+)"/g),
    names(reactIcons, /"(icon-[a-z-]+)"\s*:/g),
  );
  const catalog = read("assets/asset-preview.html");
  assert.deepEqual(
    names(standalone, /<symbol id="([^"]+)"/g),
    names(catalog, /<symbol id="([^"]+)"/g),
  );
});

test("view icon references exist in React icon map", () => {
  const source = read("src/views.jsx") + read("src/App.jsx");
  const icons = new Set(
    [...read("src/icons.jsx").matchAll(/"(icon-[a-z-]+)"\s*:/g)].map(
      (match) => match[1],
    ),
  );
  const used = new Set(
    [...source.matchAll(/name="(icon-[a-z-]+)"/g)].map((match) => match[1]),
  );
  assert.deepEqual(
    [...used].filter((name) => !icons.has(name)),
    [],
  );
});

test("dashboard alone contains the sample-data notice", () => {
  const app = read("src/App.jsx");
  assert.match(app, /page === "dashboard" && noticeVisible/);
  assert.match(app, /Data contoh/);
});

test("dashboard uses a ruled metrics band and a collapsible nav rail", () => {
  const app = read("src/App.jsx");
  const views = read("src/views.jsx");
  const css = read("styles.css");
  assert.match(views, /className="metrics"/);
  assert.match(views, /className="metric-link"/);
  assert.doesNotMatch(views, /className="stats"/);
  assert.match(app, /className="nav-label"/);
  assert.match(app, /sidebarCollapsed/);
  assert.match(app, /aria-expanded=\{!sidebarCollapsed\}/);
  assert.match(app, /className="branch-compact"/);
  assert.match(css, /\.shell\.rail \{/);
  assert.match(css, /grid-template-columns: 72px/);
});

test("demo roles gate navigation and owner-only analytics", () => {
  const app = read("src/App.jsx");
  const views = read("src/views.jsx");
  const rbac = read("src/rbac.js");
  assert.match(
    app,
    /visiblePages = pages\.filter\(\(\[id\]\) => can\(sessionUser, id\)\)/,
  );
  assert.match(app, /aria-label=\{`Akun demo/);
  assert.match(app, /setBranchId\(nextUser\.branchId \|\| "veteran"\)/);
  assert.match(rbac, /role: "owner"/);
  assert.match(rbac, /role: "staff"/);
  assert.match(rbac, /"reports"/);
  assert.match(rbac, /"revenue"/);
  assert.match(views, /const showRevenue = can\(user, "revenue"\)/);
  assert.match(views, /if \(!can\(user, "reports"\)\) return null/);
  assert.match(views, /const showUsers = can\(user, "users"\)/);
  assert.match(views, /activity--wide/);
  assert.match(views, /const showBranchSettings = can\(user, "branches"\)/);
  assert.match(
    views,
    /if \(!can\(user, "revenue"\) && branchId !== "veteran"\) return null/,
  );
});

test("schedule focuses the Jakarta current day and supports demo class entry", () => {
  const views = read("src/views.jsx");
  const css = read("styles.css");
  assert.match(views, /getWeekDates\(weekOffset, now\)/);
  assert.match(
    views,
    /className=\{`calendar-cell calendar-head\$\{index === todayIndex/,
  );
  assert.match(views, /WAKTU SEKARANG · WIB/);
  assert.match(views, /className="class-dialog"/);
  assert.match(views, /Kelas baru tersimpan selama sesi demo/);
  assert.match(views, /Waktu tersebut sudah memiliki kelas demo/);
  assert.match(css, /\.calendar-head\.today/);
  assert.match(css, /\.calendar-day--quiet/);
  assert.match(css, /\.class-time-context/);
});

test("branch switcher exposes only known branches and unavailable branch states", () => {
  const app = read("src/App.jsx");
  const data = read("src/data.js");
  const views = read("src/views.jsx");
  assert.match(app, /id="branch-select"[\s\S]*aria-label="Pilih cabang"/);
  for (const branch of ["Veteran", "Gajah Mada", "Setiabudi"]) {
    assert.ok(data.includes(`name: "${branch}"`), `missing branch ${branch}`);
  }
  assert.match(views, /Data belum tersedia/);
});
