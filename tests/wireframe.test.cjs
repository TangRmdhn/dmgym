const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const {
  addMonths,
  branches,
  formatDate,
  getBranchMonthChange,
  getBranchRevenue,
  getWeekDates,
  initialMembers,
  isBranchPageAvailable,
  nextMemberId,
  parseIndonesianDate,
} = require("../src/data.js");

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
  const thisWeek = getWeekDates(0);
  const nextWeek = getWeekDates(1);
  assert.equal(nextWeek[0].getTime() - thisWeek[0].getTime(), 7 * 86400000);
  assert.match(formatDate(thisWeek[0], { weekday: "long" }), /Selasa/i);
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
