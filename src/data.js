export const initialMembers = [
  {
    id: "DM-00841",
    name: "Nadia Putri",
    phone: "0812-3456-7810",
    plan: "Membership bulanan",
    joined: "9 Sep 2026",
    expires: "9 Des 2026",
    status: "Segera habis",
  },
  {
    id: "DM-00726",
    name: "Raka Mahendra",
    phone: "0813-2456-1182",
    plan: "Membership 3 bulan",
    joined: "12 Sep 2026",
    expires: "12 Des 2026",
    status: "Segera habis",
  },
  {
    id: "DM-00914",
    name: "Sarah Amelia",
    phone: "0812-9012-3388",
    plan: "Membership bulanan",
    joined: "10 Nov 2026",
    expires: "10 Jan 2027",
    status: "Aktif",
  },
  {
    id: "DM-00653",
    name: "Dimas Prakoso",
    phone: "0815-8877-2011",
    plan: "All-branch tahunan",
    joined: "3 Jan 2026",
    expires: "3 Jan 2027",
    status: "Aktif",
  },
  {
    id: "DM-00598",
    name: "Siti Ananda",
    phone: "0812-7771-2440",
    plan: "All-branch tahunan",
    joined: "15 Des 2025",
    expires: "15 Des 2026",
    status: "Segera habis",
  },
  {
    id: "DM-00472",
    name: "Bima Saputra",
    phone: "0819-2345-9123",
    plan: "Membership bulanan",
    joined: "8 Jun 2026",
    expires: "8 Nov 2026",
    status: "Expired",
  },
  {
    id: "DM-00388",
    name: "Maya Lestari",
    phone: "0812-6334-1230",
    plan: "Membership 3 bulan",
    joined: "1 Okt 2026",
    expires: "1 Jan 2027",
    status: "Aktif",
  },
  {
    id: "DM-00251",
    name: "Fajar Nugroho",
    phone: "0813-5690-4512",
    plan: "Membership bulanan",
    joined: "1 Agu 2026",
    expires: "1 Des 2026",
    status: "Expired",
  },
];

export const products = [
  {
    name: "Membership Bulanan",
    category: "Membership",
    price: 450000,
    icon: "icon-id-card",
    months: 1,
  },
  {
    name: "Membership 3 Bulan",
    category: "Membership",
    price: 1200000,
    icon: "icon-id-card",
    months: 3,
  },
  {
    name: "All-Branch Tahunan",
    category: "Membership",
    price: 4200000,
    icon: "icon-id-card",
    months: 12,
  },
  {
    name: "Personal Training",
    category: "Kelas",
    price: 250000,
    icon: "icon-dumbbell",
  },
  { name: "Tiket Zumba", category: "Kelas", price: 75000, icon: "icon-ticket" },
  {
    name: "Botol Shaker",
    category: "Produk",
    price: 85000,
    icon: "icon-bottle",
  },
  { name: "Handuk Gym", category: "Produk", price: 65000, icon: "icon-box" },
  { name: "Protein Bar", category: "Produk", price: 35000, icon: "icon-box" },
  {
    name: "Tiket Yoga Flow",
    category: "Kelas",
    price: 80000,
    icon: "icon-ticket",
  },
];

export const initialCheckins = [
  {
    name: "Nadia Putri",
    plan: "Membership bulanan",
    phone: "0812-3456-7810",
    time: "10:42",
    status: "Segera habis",
  },
  {
    name: "Raka Mahendra",
    plan: "Membership 3 bulan",
    phone: "0813-2456-1182",
    time: "10:36",
    status: "Segera habis",
  },
  {
    name: "Sarah Amelia",
    plan: "Membership bulanan",
    phone: "0812-9012-3388",
    time: "10:21",
    status: "Aktif",
  },
  {
    name: "Dimas Prakoso",
    plan: "All-branch tahunan",
    phone: "0815-8877-2011",
    time: "10:08",
    status: "Aktif",
  },
];

export const initialTransactions = [
  {
    id: "TRX-00327",
    member: "Raka Mahendra",
    time: "10:18",
    item: "Membership 3 Bulan",
    method: "Transfer",
    total: 1200000,
  },
  {
    id: "TRX-00326",
    member: "Sarah Amelia",
    time: "09:52",
    item: "Botol Shaker",
    method: "Tunai",
    total: 85000,
  },
  {
    id: "TRX-00325",
    member: "Walk-in",
    time: "09:14",
    item: "Tiket Zumba",
    method: "QRIS",
    total: 75000,
  },
];

export const schedule = [
  [
    "07.00",
    [
      "Yoga Flow|Maya|9/15|blue",
      "",
      "Zumba|Maya|14/20|gold",
      "",
      "Boxing|Aditya|8/12|purple",
      "",
      "",
    ],
  ],
  [
    "09.00",
    [
      "Zumba|Maya|12/20|gold",
      "",
      "",
      "Aerofitness|Rina|11/18|green",
      "",
      "Yoga Flow|Maya|7/15|blue",
      "",
    ],
  ],
  [
    "11.00",
    [
      "",
      "Boxing|Aditya|10/12|purple",
      "Boxing|Aditya|8/12|purple",
      "",
      "Zumba|Maya|16/20|gold",
      "",
      "Aerofitness|Rina|13/18|green",
    ],
  ],
  [
    "13.00",
    [
      "Aerofitness|Rina|12/18|green",
      "",
      "Yoga Flow|Maya|8/15|blue",
      "",
      "",
      "Zumba|Maya|10/20|gold",
      "",
    ],
  ],
  [
    "15.00",
    [
      "",
      "Zumba|Maya|15/20|gold",
      "",
      "Boxing|Aditya|9/12|purple",
      "",
      "",
      "Yoga Flow|Maya|8/15|blue",
    ],
  ],
  [
    "17.00",
    [
      "",
      "",
      "Zumba|Maya|18/20|gold",
      "",
      "Aerofitness|Rina|14/18|green",
      "",
      "Boxing|Aditya|7/12|purple",
    ],
  ],
];

export const revenuePeriods = {
  30: {
    change: "6,2%",
    labels: [
      "10 Nov",
      "15 Nov",
      "20 Nov",
      "25 Nov",
      "30 Nov",
      "5 Des",
      "9 Des",
    ],
    values: ["Rp 0", "Rp 2 jt", "Rp 4 jt", "Rp 6 jt", "Rp 8 jt"],
    line: "M0 164C35 152 57 126 100 137S165 99 207 118S268 81 307 95S370 68 410 82S470 57 510 72S570 43 610 57S675 31 720 39",
    previous:
      "M0 155C40 140 62 162 103 143S170 151 207 130S267 151 307 126S370 139 410 118S470 145 510 111S570 132 610 101S675 121 720 92",
  },
  7: {
    change: "3,4%",
    labels: ["3 Des", "4 Des", "5 Des", "6 Des", "7 Des", "8 Des", "9 Des"],
    values: ["Rp 0", "Rp 1 jt", "Rp 2 jt", "Rp 3 jt", "Rp 4 jt"],
    line: "M0 176C45 160 68 170 120 138S195 155 240 116S315 129 360 105S430 116 480 76S560 98 610 61S675 75 720 34",
    previous:
      "M0 183C48 174 78 177 124 159S202 168 251 141S330 151 377 129S450 136 499 112S575 125 625 96S681 108 720 82",
  },
  12: {
    change: "9,1%",
    labels: ["Jan", "Mar", "Mei", "Jul", "Sep", "Nov", "Des"],
    values: ["Rp 0", "Rp 10 jt", "Rp 20 jt", "Rp 30 jt", "Rp 40 jt"],
    line: "M0 178C48 166 72 150 120 157S195 130 240 137S315 102 360 119S430 81 480 94S555 68 600 76S672 48 720 34",
    previous:
      "M0 190C50 177 80 168 125 173S200 152 245 161S320 135 365 143S440 115 485 126S560 98 605 109S675 83 720 74",
  },
};

export const reportPeriods = {
  "2026-12": {
    total: 128.4,
    change: "12,8% vs bulan lalu",
    branches: [42.8, 46.2, 39.4],
    categories: [98.2, 18.4, 11.8],
    operations: [2461, 86, 214, 128],
    previous: [113.8, 79, 2312, 333],
  },
  "2026-11": {
    total: 113.8,
    change: "8,6% vs bulan lalu",
    branches: [40.3, 41.5, 32],
    categories: [87.1, 16.3, 10.4],
    operations: [2312, 79, 198, 119],
    previous: [104.8, 73, 2173, 307],
  },
};

export const branches = [
  { id: "veteran", name: "Veteran", activeMembers: 1284 },
  { id: "gajah-mada", name: "Gajah Mada", activeMembers: 946 },
  { id: "setiabudi", name: "Setiabudi", activeMembers: 712 },
];

export const getBranchRevenue = (branchId, month) => {
  const branchIndex = branches.findIndex((branch) => branch.id === branchId);
  return branchIndex < 0
    ? null
    : (reportPeriods[month]?.branches[branchIndex] ?? null);
};

export const getBranchMonthChange = (branchId, month) => {
  const current = getBranchRevenue(branchId, month);
  const previousMonth = month === "2026-12" ? "2026-11" : "2026-10";
  const previous = getBranchRevenue(branchId, previousMonth);
  if (current === null || previous === null || previous === 0) return null;
  return `${(((current - previous) / previous) * 100).toFixed(1).replace(".", ",")}% dibanding bulan lalu`;
};

export const isBranchPageAvailable = (branchId, page) =>
  branches.some((branch) => branch.id === branchId) &&
  (branchId === "veteran" || page === "dashboard" || page === "reports");

export const rupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
export const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
export const statusClass = (status) =>
  status === "Aktif" ? "active" : status === "Expired" ? "expired" : "warn";
export const getJakartaTime = (date = new Date()) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Jakarta",
  }).format(date);
export const getJakartaDate = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Jakarta",
  }).formatToParts(date);
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  return `${values.year}-${values.month}-${values.day}`;
};
export const formatDate = (date, options) =>
  new Intl.DateTimeFormat("id-ID", { ...options, timeZone: "UTC" }).format(
    date,
  );
export const getWeekDates = (offset, baseDate = new Date()) => {
  const [year, month, day] = getJakartaDate(baseDate).split("-").map(Number);
  const current = new Date(Date.UTC(year, month - 1, day));
  const anchor = Date.UTC(2026, 11, 8);
  const weekDelta =
    Math.floor((current.getTime() - anchor) / 604800000) + offset;
  const start = new Date(anchor + weekDelta * 604800000);
  return Array.from(
    { length: 7 },
    (_, day) => new Date(start.getTime() + day * 86400000),
  );
};
export const nextMemberId = (members) =>
  `DM-${String(members.reduce((highest, member) => Math.max(highest, Number(member.id?.replace(/\D/g, "")) || 0), 0) + 1).padStart(5, "0")}`;
export const addMonths = (date, monthsToAdd) => {
  const targetMonth = date.getUTCMonth() + monthsToAdd;
  const targetYear = date.getUTCFullYear() + Math.floor(targetMonth / 12);
  const normalizedMonth = targetMonth % 12;
  const lastDay = new Date(
    Date.UTC(targetYear, normalizedMonth + 1, 0),
  ).getUTCDate();
  return new Date(
    Date.UTC(targetYear, normalizedMonth, Math.min(date.getUTCDate(), lastDay)),
  );
};

export const parseIndonesianDate = (value) => {
  const match = value.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const months = {
    jan: 0,
    januari: 0,
    feb: 1,
    februari: 1,
    mar: 2,
    maret: 2,
    apr: 3,
    april: 3,
    mei: 4,
    jun: 5,
    juni: 5,
    jul: 6,
    juli: 6,
    agu: 7,
    agustus: 7,
    sep: 8,
    september: 8,
    okt: 9,
    oktober: 9,
    nov: 10,
    november: 10,
    des: 11,
    desember: 11,
  };
  const month = months[match[2].toLocaleLowerCase("id")];
  return month === undefined
    ? null
    : new Date(Date.UTC(Number(match[3]), month, Number(match[1])));
};
