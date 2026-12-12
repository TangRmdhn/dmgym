const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const {
  addMonths,
  branches,
  formatDate,
  getBranchMonthChange,
  getBranchRevenue,
  getJakartaDate,
  getJakartaTime,
  getWeekDates,
  initialMembers,
  isBranchPageAvailable,
  nextMemberId,
  parseIndonesianDate,
} = require("../src/data.js");
const { can, demoUsers } = require("../src/rbac.js");

test("demo account capabilities separate owner analytics from staff operations", () => {
  const [owner, staff] = demoUsers;

  assert.equal(can(owner, "reports"), true);
  assert.equal(can(owner, "revenue"), true);
  assert.equal(can(owner, "branches"), true);
  assert.equal(can(staff, "dashboard"), true);
  assert.equal(can(staff, "checkin"), true);
  assert.equal(can(staff, "reports"), false);
  assert.equal(can(staff, "revenue"), false);
  assert.equal(can(staff, "branches"), false);
});

test("membership renewal clamps to the last day of a shorter month", () => {
  const januaryThirtyFirst = new Date(Date.UTC(2027, 0, 31));

  assert.equal(
    addMonths(januaryThirtyFirst, 1).toISOString(),
    "2027-02-28T00:00:00.000Z",
  );
});

test("membership expiry dates parse Indonesian month abbreviations", () => {
  assert.equal(
    parseIndonesianDate("9 Des 2026").toISOString(),
    "2026-12-09T00:00:00.000Z",
  );
});

test("new member IDs increment sequentially", () => {
  const members = [...initialMembers];
  assert.equal(nextMemberId(members), "DM-00915");
  members.unshift({ id: nextMemberId(members) });
  assert.equal(nextMemberId(members), "DM-00916");
});

test("schedule dates advance by week and preserve Indonesian day labels", () => {
  const now = new Date("2026-12-12T05:30:00.000Z");
  const thisWeek = getWeekDates(0, now);
  const nextWeek = getWeekDates(1, now);
  assert.equal(nextWeek[0].getTime() - thisWeek[0].getTime(), 7 * 86400000);
  assert.match(formatDate(thisWeek[0], { weekday: "long" }), /Selasa/i);
  assert.equal(thisWeek[4].toISOString().slice(0, 10), getJakartaDate(now));
});

test("Jakarta date and clock follow WIB across UTC midnight", () => {
  const utcTime = new Date("2026-12-11T18:05:00.000Z");
  assert.equal(getJakartaDate(utcTime), "2026-12-12");
  assert.equal(getJakartaTime(utcTime), "01:05");
});

test("calendar week stays anchored to its demo data week while tracking today", () => {
  const future = getWeekDates(0, new Date("2027-01-23T05:00:00.000Z"));
  const demo = getWeekDates(0, new Date("2026-12-12T05:30:00.000Z"));
  assert.equal(future[0].getTime() - demo[0].getTime(), 42 * 86400000);
  assert.equal(future[6].getTime() - demo[6].getTime(), 42 * 86400000);
});

test("branch switcher summary uses the existing per-branch figures", () => {
  assert.deepEqual(
    branches.map(({ id, name }) => [id, name]),
    [
      ["veteran", "Veteran"],
      ["gajah-mada", "Gajah Mada"],
      ["setiabudi", "Setiabudi"],
    ],
  );
  assert.equal(getBranchRevenue("gajah-mada", "2026-12"), 46.2);
  assert.equal(getBranchRevenue("setiabudi", "2026-11"), 32);
  assert.equal(
    getBranchMonthChange("gajah-mada", "2026-12"),
    "11,3% dibanding bulan lalu",
  );
});

test("only existing branch detail is available outside Veteran", () => {
  assert.equal(isBranchPageAvailable("veteran", "pos"), true);
  assert.equal(isBranchPageAvailable("gajah-mada", "dashboard"), true);
  assert.equal(isBranchPageAvailable("setiabudi", "reports"), true);
  for (const page of ["members", "checkin", "pos", "schedule", "settings"]) {
    assert.equal(isBranchPageAvailable("gajah-mada", page), false);
  }
});
