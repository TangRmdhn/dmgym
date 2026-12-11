const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const test = require("node:test");

const source = fs.readFileSync(
  new URL("../app.js", `file://${__filename}`),
  "utf8",
);

function createElement(id) {
  return {
    id,
    value: "",
    textContent: "",
    innerHTML: "",
    open: false,
    disabled: false,
    dataset: {},
    attributes: {},
    elements: { plan: { value: "Membership bulanan", disabled: false } },
    classList: {
      add() {},
      remove() {},
      toggle() {},
      contains() {
        return false;
      },
    },
    addEventListener() {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    removeAttribute(name) {
      delete this.attributes[name];
    },
    focus(options) {
      this.focused = true;
      this.focusOptions = options;
    },
    showModal() {
      this.open = true;
    },
    close() {
      this.open = false;
    },
  };
}

function loadApplication() {
  const elements = new Map();
  const views = new Map();
  const links = new Map();
  let selectedView;
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, createElement(id));
      if (id.startsWith("view-")) selectedView = elements.get(id);
      return elements.get(id);
    },
    querySelectorAll(selector) {
      if (selector === ".view") return [...views.values()];
      if (selector === ".nav a[data-view]") return [...links.values()];
      return [];
    },
    addEventListener() {},
  };
  for (const name of [
    "dashboard",
    "members",
    "checkin",
    "pos",
    "schedule",
    "reports",
    "settings",
  ]) {
    const page = createElement(`view-${name}`);
    page.dataset.title = name;
    views.set(name, page);
  }
  for (const name of ["dashboard", "members", "checkin"]) {
    const link = createElement(`link-${name}`);
    link.dataset.view = name;
    links.set(name, link);
  }
  elements.set("class-filter", createElement("class-filter"));
  elements.set("chart-range", createElement("chart-range"));
  elements.set("report-month", createElement("report-month"));
  elements.set("member-filter", createElement("member-filter"));
  elements.set("member-plan-filter", createElement("member-plan-filter"));
  elements.set("pos-member", createElement("pos-member"));
  elements.set("register-member", createElement("register-member"));
  elements.set("membership-hint", createElement("membership-hint"));
  elements.set("member-modal", createElement("member-modal"));
  elements.set("member-modal-title", createElement("member-modal-title"));
  elements.set("member-form-hint", createElement("member-form-hint"));
  elements.set("save-member", createElement("save-member"));
  elements.set("checkout", createElement("checkout"));
  elements.set("cart-items", createElement("cart-items"));
  elements.set("cart-subtotal", createElement("cart-subtotal"));
  elements.set("cart-total", createElement("cart-total"));
  elements.set("product-search", createElement("product-search"));
  elements.set("member-rows", createElement("member-rows"));
  elements.set("member-empty", createElement("member-empty"));
  elements.set("member-count", createElement("member-count"));
  elements.set("transaction-rows", createElement("transaction-rows"));
  elements.set("member-form", createElement("member-form"));
  elements.set("member-search", createElement("member-search"));
  elements.set("checkin-search", createElement("checkin-search"));
  elements.set("checkin-log", createElement("checkin-log"));
  elements.set("checkin-total", createElement("checkin-total"));
  elements.set("check-summary-count", createElement("check-summary-count"));
  elements.set("clear-cart", createElement("clear-cart"));
  elements.set("close-notice", createElement("close-notice"));
  elements.set("menu-toggle", createElement("menu-toggle"));
  elements.set("notice", createElement("notice"));
  elements.set("member-modal", createElement("member-modal"));
  elements.set("sidebar", createElement("sidebar"));
  elements.set("sidebar-close", createElement("sidebar-close"));
  elements.set("sidebar-backdrop", createElement("sidebar-backdrop"));
  elements.set("crumb", createElement("crumb"));
  elements.set("toast", createElement("toast"));
  elements.set("week-label", createElement("week-label"));
  elements.set("calendar", createElement("calendar"));
  elements.set("schedule-agenda", createElement("schedule-agenda"));
  const window = { scrollTo() {} };
  const context = {
    document,
    window,
    history: { replaceState() {} },
    Intl,
    Date,
    Map,
    FormData,
    setTimeout,
    clearTimeout,
    console,
    location: { hash: "" },
  };
  vm.runInNewContext(source, context, { filename: "app.js" });
  return {
    context,
    elements,
    views,
    getSelectedView: () => selectedView,
    members: vm.runInContext("members", context),
  };
}

test("dashboard navigation marks the current destination and focuses it", () => {
  const { context, getSelectedView } = loadApplication();
  context.navigate("checkin");
  const activeLink = context.document.querySelectorAll(".nav a[data-view]")[2];
  assert.equal(activeLink.attributes["aria-current"], "page");
  assert.equal(getSelectedView().id, "view-checkin");
  assert.equal(getSelectedView().focused, true);
  assert.equal(getSelectedView().focusOptions.preventScroll, true);
});

test("schedule renders a filtered mobile agenda for each matching class day", () => {
  const { context, elements } = loadApplication();
  elements.get("class-filter").value = "Boxing";
  context.renderSchedule();
  const agenda = elements.get("schedule-agenda").innerHTML;
  assert.match(agenda, /agenda-day/);
  assert.match(agenda, /Boxing/);
  assert.doesNotMatch(agenda, /Yoga Flow/);
});

test("empty schedule filter provides explicit feedback", () => {
  const { context, elements } = loadApplication();
  elements.get("class-filter").value = "Pilates";
  context.renderSchedule();
  assert.match(
    elements.get("schedule-agenda").innerHTML,
    /Tidak ada kelas pada filter ini/,
  );
});

test("membership renewal clamps to the last day of a shorter month", () => {
  const { context } = loadApplication();
  const januaryThirtyFirst = new Date(Date.UTC(2027, 0, 31));

  assert.equal(
    context.addMonths(januaryThirtyFirst, 1).toISOString(),
    "2027-02-28T00:00:00.000Z",
  );
});

test("membership expiry dates parse Indonesian month abbreviations", () => {
  const { context } = loadApplication();

  assert.equal(
    context.parseIndonesianDate("9 Des 2026").toISOString(),
    "2026-12-09T00:00:00.000Z",
  );
});

test("new member IDs increment sequentially", () => {
  const { context, members } = loadApplication();

  assert.equal(context.nextMemberId(), "DM-00915");
  members.unshift({ id: context.nextMemberId() });
  assert.equal(context.nextMemberId(), "DM-00916");
});
