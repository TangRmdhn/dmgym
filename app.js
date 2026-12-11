"use strict";

const members = [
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
const products = [
  {
    name: "Membership Bulanan",
    category: "Membership",
    price: 450000,
    icon: "icon-id-card",
    durationMonths: 1,
  },
  {
    name: "Membership 3 Bulan",
    category: "Membership",
    price: 1200000,
    icon: "icon-id-card",
    durationMonths: 3,
  },
  {
    name: "All-Branch Tahunan",
    category: "Membership",
    price: 4200000,
    icon: "icon-id-card",
    durationMonths: 12,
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
const checkins = [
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
const transactions = [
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
const schedule = [
  [
    "07.00",
    [
      "Yoga Flow|Maya|9/15|blue",
      "",
      "Zumba|Maya|14/20|gold",
      "",
      "Boxing|Aditya|8/12|purple",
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
const revenuePeriods = {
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
const reportPeriods = {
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
const cart = new Map();
let activeCategory = "Semua";
let weekOffset = 0;
let toastTimer;
let lastMenuTrigger;

function rupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
}
function icon(name, size) {
  const extra = size ? ` icon--${size}` : "";
  return `<svg class="icon${extra}" aria-hidden="true"><use href="#${name}"></use></svg>`;
}
function changeMarkup(value, negative) {
  const arrow = negative ? "icon-arrow-down-right" : "icon-arrow-up-right";
  return `${icon(arrow, "sm")} ${String(value).replace(/^[+-]/, "")}`;
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
function navigate(viewName) {
  const view = document.getElementById(`view-${viewName}`);
  if (!view) return;
  closeMobileNavigation(false);
  document.querySelectorAll(".view").forEach((page) => {
    page.hidden = page !== view;
    page.classList.toggle("active", page === view);
  });
  view.setAttribute("tabindex", "-1");
  view.focus({ preventScroll: true });
  document.querySelectorAll(".nav a[data-view]").forEach((link) => {
    const isCurrent = link.dataset.view === viewName;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.getElementById("crumb").textContent = view.dataset.title;
  if (viewName === "reports") renderReport();
  history.replaceState(null, "", `#${viewName}`);
  window.scrollTo({ top: 0, behavior: "auto" });
}
function memberStatusClass(status) {
  if (status === "Aktif") return "active";
  if (status === "Expired") return "expired";
  return "warn";
}
function renderMembers() {
  const query = document
    .getElementById("member-search")
    .value.trim()
    .toLocaleLowerCase("id");
  const selectedStatus = document.getElementById("member-filter").value;
  const selectedPlan = document.getElementById("member-plan-filter").value;
  const filtered = members.filter((member) => {
    const matchesQuery =
      `${member.name} ${member.phone} ${member.plan} ${member.id}`
        .toLocaleLowerCase("id")
        .includes(query);
    const matchesStatus =
      selectedStatus === "all" || member.status === selectedStatus;
    const matchesPlan =
      selectedPlan === "all" ||
      member.plan.toLocaleLowerCase("id").includes(selectedPlan);
    return matchesQuery && matchesStatus && matchesPlan;
  });
  document.getElementById("member-rows").innerHTML = filtered
    .map(
      (member) =>
        `<tr><td><b>${escapeHtml(member.name)}</b><small class="cell-sub">${escapeHtml(member.id)}</small></td><td>${escapeHtml(member.phone)}</td><td>${escapeHtml(member.plan)}</td><td>${escapeHtml(member.joined)}</td><td>${escapeHtml(member.expires)}</td><td><span class="badge ${memberStatusClass(member.status)}">${escapeHtml(member.status)}</span></td><td><button class="text-button member-detail" aria-label="Lihat detail ${escapeHtml(member.name)} (simulasi)" data-toast="Detail ${escapeHtml(member.name)} · simulasi">${icon("icon-more")}</button></td></tr>`,
    )
    .join("");
  document
    .getElementById("member-empty")
    .classList.toggle("show", filtered.length === 0);
  document.getElementById("member-count").textContent =
    `Menampilkan ${filtered.length} dari ${members.length} member sampel`;
}

function renderRevenueChart() {
  const period = revenuePeriods[document.getElementById("chart-range").value];
  document.querySelector(".chart .line").setAttribute("d", period.line);
  document
    .querySelector(".chart .prev-line")
    .setAttribute("d", period.previous);
  document.getElementById("chart-change").innerHTML = changeMarkup(
    period.change,
  );
  document.getElementById("chart-ylabels").innerHTML = period.values
    .map((value) => `<span>${value}</span>`)
    .reverse()
    .join("");
  document.getElementById("chart-xlabels").innerHTML = period.labels
    .map((label) => `<span>${label}</span>`)
    .join("");
}

function renderReport() {
  const periodId = document.getElementById("report-month").value;
  const period = reportPeriods[periodId];
  const monthLabel = document.querySelector(
    "#report-month option:checked",
  ).textContent;
  const [membership, classes, products] = period.categories;
  const [checkins, newMembers, renewals, classesHeld] = period.operations;
  const [
    previousRevenue,
    previousNewMembers,
    previousCheckins,
    transactionCount,
  ] = period.previous;

  document.getElementById("report-total-revenue").textContent =
    `Rp ${period.total.toFixed(1).replace(".", ",")} jt`;
  document.getElementById("report-revenue-change").innerHTML = changeMarkup(
    period.change,
  );
  document.getElementById("report-new-members").textContent =
    newMembers.toLocaleString("id-ID");
  const membersChange = formatChange(newMembers, previousNewMembers);
  document.getElementById("report-members-change").innerHTML =
    `${changeMarkup(membersChange.value, membersChange.negative)} vs bulan lalu`;
  document.getElementById("report-total-visits").textContent =
    checkins.toLocaleString("id-ID");
  const visitsChange = formatChange(checkins, previousCheckins);
  document.getElementById("report-visits-change").innerHTML =
    `${changeMarkup(visitsChange.value, visitsChange.negative)} vs bulan lalu`;
  document.getElementById("report-average-sale").textContent =
    `Rp ${Math.round((period.total * 1000000) / transactionCount / 1000)} rb`;
  document.getElementById("report-transaction-count").textContent =
    transactionCount.toLocaleString("id-ID");
  document.getElementById("report-category-caption").textContent =
    `Komposisi transaksi seluruh cabang · ${monthLabel}`;
  document.getElementById("report-branch-caption").textContent =
    `Ringkasan ${monthLabel}`;
  document.getElementById("report-operations-caption").textContent =
    `Periode ${monthLabel} · data demo`;
  document
    .querySelectorAll(".branch-stats > div > strong")
    .forEach((item, index) => {
      item.textContent = `Rp ${period.branches[index].toFixed(1).replace(".", ",")} jt`;
    });
  document.querySelectorAll(".bars > div").forEach((item, index) => {
    const values = [membership, classes, products];
    const share = Math.round((values[index] / period.total) * 100);
    item.querySelector("i b").style.width = `${share}%`;
    item.querySelector("strong").textContent =
      `Rp ${values[index].toFixed(1).replace(".", ",")} jt`;
  });
  document
    .querySelectorAll(".view.active .ops-summary > div strong")
    .forEach((item, index) => {
      const values = [checkins, newMembers, renewals, classesHeld];
      const labels = ["kunjungan", "member", "member", "sesi"];
      item.textContent = `${values[index].toLocaleString("id-ID")} ${labels[index]}`;
    });
}

function formatChange(current, previous) {
  const percentage = ((current - previous) / previous) * 100;
  return {
    value: `${Math.abs(percentage).toFixed(1).replace(".", ",")}%`,
    negative: percentage < 0,
  };
}

function openMobileNavigation() {
  const sidebar = document.getElementById("sidebar");
  const trigger = document.getElementById("menu-toggle");
  lastMenuTrigger = trigger;
  sidebar.classList.add("open");
  sidebar.setAttribute("role", "dialog");
  sidebar.setAttribute("aria-modal", "true");
  document.querySelector(".main").inert = true;
  document.getElementById("sidebar-backdrop").hidden = false;
  trigger.setAttribute("aria-expanded", "true");
  document.getElementById("sidebar-close").focus();
}

function closeMobileNavigation(returnFocus = true) {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar.classList.contains("open")) return;
  sidebar.classList.remove("open");
  sidebar.removeAttribute("role");
  sidebar.removeAttribute("aria-modal");
  document.querySelector(".main").inert = false;
  document.getElementById("sidebar-backdrop").hidden = true;
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  if (returnFocus && lastMenuTrigger) lastMenuTrigger.focus();
}

function trapNavigationFocus(event) {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar.classList.contains("open") || event.key !== "Tab") return;
  const focusable = [
    ...sidebar.querySelectorAll("a[href], button:not([disabled])"),
  ];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
function findMembers(query) {
  const normalized = query.trim().toLocaleLowerCase("id");
  if (normalized.length < 2) return [];
  return members
    .filter((member) =>
      `${member.name} ${member.phone}`
        .toLocaleLowerCase("id")
        .includes(normalized),
    )
    .slice(0, 4);
}
function renderCheckinSearch() {
  const input = document.getElementById("checkin-search");
  const results = document.getElementById("checkin-results");
  const query = input.value.trim();
  if (query.length < 2) {
    results.innerHTML =
      '<span class="muted">Ketik minimal 2 karakter untuk mencari.</span>';
    return;
  }
  const found = findMembers(query);
  if (!found.length) {
    results.innerHTML =
      '<span class="muted">Member tidak ditemukan. Coba nama atau nomor lain.</span>';
    return;
  }
  results.innerHTML = found
    .map(
      (member) =>
        `<div class="result-card"><b class="avatar gold">${member.name
          .split(" ")
          .map((part) => part[0])
          .slice(0, 2)
          .join(
            "",
          )}</b><span><strong>${escapeHtml(member.name)}</strong><small>${escapeHtml(member.plan)} · ${escapeHtml(member.phone)}</small></span><span class="badge ${memberStatusClass(member.status)}">${escapeHtml(member.status)}</span><button class="ui-button ui-button--primary" data-checkin="${escapeHtml(member.name)}">Check-in</button></div>`,
    )
    .join("");
}
function renderCheckinLog() {
  document.getElementById("checkin-log").innerHTML = checkins
    .slice(0, 5)
    .map(
      (member) =>
        `<div class="log-row"><b class="avatar">${member.name
          .split(" ")
          .map((part) => part[0])
          .slice(0, 2)
          .join(
            "",
          )}</b><span><b>${escapeHtml(member.name)}</b><small>${escapeHtml(member.plan)}</small></span><time>${member.time}</time></div>`,
    )
    .join("");
}
function recordCheckin(name) {
  const member = members.find((person) => person.name === name);
  if (!member || member.status === "Expired") {
    showToast("Membership expired. Perpanjang membership sebelum check-in.");
    return;
  }
  const now = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date());
  checkins.unshift({ ...member, time: now });
  document.getElementById("checkin-total").textContent =
    Number(document.getElementById("checkin-total").textContent) + 1;
  document.getElementById("check-summary-count").textContent =
    document.getElementById("checkin-total").textContent;
  document.getElementById("checkin-results").innerHTML =
    `<div class="result-card"><b class="avatar gold">${icon("icon-check")}</b><span><strong>${escapeHtml(name)} berhasil check-in</strong><small>${now} · Cabang Veteran</small></span><span class="badge active">Tercatat</span></div>`;
  renderCheckinLog();
  showToast(`${name} berhasil check-in dan tercatat di data demo.`);
}
function renderProducts() {
  const query = document
    .getElementById("product-search")
    .value.trim()
    .toLocaleLowerCase("id");
  const filtered = products.filter(
    (product) =>
      (activeCategory === "Semua" || product.category === activeCategory) &&
      product.name.toLocaleLowerCase("id").includes(query),
  );
  document.getElementById("product-grid").innerHTML = filtered
    .map(
      (product, index) =>
        `<button class="product-card" data-product="${products.indexOf(product)}"><span class="product-symbol">${icon(product.icon)}</span><strong>${escapeHtml(product.name)}</strong><small>${rupiah(product.price)}</small></button>`,
    )
    .join("");
}

function getMembershipItems() {
  return [...cart.keys()]
    .map((index) => products[index])
    .filter((product) => product.category === "Membership");
}

function hasMembershipInCart() {
  return getMembershipItems().length > 0;
}

function renderPosMemberOptions() {
  const select = document.getElementById("pos-member");
  const selectedValue = select.value;
  const options = members.map(
    (member, index) =>
      `<option value="member-${index}">${escapeHtml(member.name)} · ${escapeHtml(member.phone)}</option>`,
  );
  select.innerHTML =
    '<option value="walk-in">Walk-in / non-member</option>' + options.join("");

  if (members.some((member, index) => `member-${index}` === selectedValue)) {
    select.value = selectedValue;
  } else {
    select.value = "walk-in";
  }
}

function updateMembershipPrompt() {
  const hasMembership = hasMembershipInCart();
  const memberSelected =
    document.getElementById("pos-member").value !== "walk-in";
  const hint = document.getElementById("membership-hint");
  const checkout = document.getElementById("checkout");

  hint.textContent = !hasMembership
    ? "Pilih membership dari daftar produk untuk mengaitkan paket dengan member."
    : memberSelected
      ? `Membership ${getMembershipItems()[0].name} akan ditambahkan ke member yang dipilih.`
      : "Pendaftaran member diperlukan sebelum transaksi membership dicatat.";
  checkout.textContent =
    hasMembership && !memberSelected
      ? "Daftarkan member & lanjutkan"
      : "Catat transaksi demo";
  checkout.disabled = cart.size === 0;
}

function openMembershipRegistration() {
  if (!hasMembershipInCart()) return;
  const dialog = document.getElementById("member-modal");
  const form = document.getElementById("member-form");
  form.dataset.source = "pos";
  form.elements.plan.value = getMembershipPlanOption(getMembershipItems()[0]);
  form.elements.plan.disabled = true;
  document.getElementById("member-modal-title").textContent =
    "Daftarkan member & lanjutkan transaksi";
  document.getElementById("save-member").textContent =
    "Daftarkan & catat transaksi";
  document.getElementById("member-form-hint").textContent =
    "Profil member dan membership akan dicatat bersama transaksi demo ini.";
  dialog.showModal();
}

function resetRegistrationModal() {
  const form = document.getElementById("member-form");
  form.dataset.source = "members";
  form.elements.plan.disabled = false;
  document.getElementById("member-modal-title").textContent = "Tambah member";
  document.getElementById("save-member").textContent = "Simpan member";
  document.getElementById("member-form-hint").textContent =
    "Data hanya ditambahkan ke tabel demo di halaman ini.";
}

function getMembershipPlanOption(product) {
  const plans = {
    "Membership Bulanan": "Membership bulanan",
    "Membership 3 Bulan": "Membership 3 bulan",
    "All-Branch Tahunan": "All-branch tahunan",
  };
  return plans[product.name];
}
function updateCart() {
  const entries = [...cart.entries()];
  const target = document.getElementById("cart-items");
  target.innerHTML = entries.length
    ? entries
        .map(
          ([index, quantity]) =>
            `<div class="cart-item"><span><strong>${escapeHtml(products[index].name)}</strong><small>${rupiah(products[index].price)} / item</small></span><span class="quantity"><button data-quantity="${index}" data-change="-1" aria-label="Kurangi">${icon("icon-minus", "sm")}</button><b>${quantity}</b><button data-quantity="${index}" data-change="1" aria-label="Tambah">${icon("icon-plus", "sm")}</button></span><strong>${rupiah(products[index].price * quantity)}</strong></div>`,
        )
        .join("")
    : '<div class="cart-empty">Keranjang masih kosong.<small>Pilih produk untuk memulai.</small></div>';
  const total = entries.reduce(
    (sum, [index, quantity]) => sum + products[index].price * quantity,
    0,
  );
  document.getElementById("cart-subtotal").textContent = rupiah(total);
  document.getElementById("cart-total").textContent = rupiah(total);
  updateMembershipPrompt();
}
function addProduct(index) {
  const product = products[index];
  const hasDifferentMembership =
    product.category === "Membership" &&
    [...cart.keys()].some(
      (cartIndex) =>
        products[cartIndex].category === "Membership" && cartIndex !== index,
    );
  if (hasDifferentMembership) {
    showToast("Pilih satu jenis membership per transaksi.");
    return;
  }
  cart.set(index, (cart.get(index) || 0) + 1);
  updateCart();
}
function changeQuantity(index, change) {
  const quantity = (cart.get(index) || 0) + change;
  if (quantity <= 0) cart.delete(index);
  else cart.set(index, quantity);
  updateCart();
}
function finishSale() {
  const items = [...cart.entries()];
  if (!items.length) return;
  if (
    hasMembershipInCart() &&
    document.getElementById("pos-member").value === "walk-in"
  ) {
    openMembershipRegistration();
    return;
  }
  const selectedMember = getSelectedPosMember();
  const membershipUpdates = selectedMember
    ? updateMemberPlanFromSale(selectedMember, items)
    : false;
  completeSale(selectedMember, membershipUpdates);
}

function completeSale(member, membershipUpdated = true) {
  const items = [...cart.entries()];
  const total = items.reduce(
    (sum, [index, quantity]) => sum + products[index].price * quantity,
    0,
  );
  transactions.unshift({
    id: `TRX-${String(328 + transactions.length).padStart(5, "0")}`,
    member: member?.name || "Walk-in",
    time: getJakartaTime(),
    item: items
      .map(([index, quantity]) => `${products[index].name} ×${quantity}`)
      .join(", "),
    method: document.getElementById("payment").value,
    total,
  });
  renderTransactions();
  cart.clear();
  updateCart();
  document.getElementById("pos-member").value = member
    ? `member-${members.indexOf(member)}`
    : "walk-in";
  updateMembershipPrompt();
  showToast(
    `Transaksi demo ${rupiah(total)} dicatat${membershipUpdated ? " dan membership diperbarui" : ""}. Pembayaran tidak diproses.`,
  );
}

function getSelectedPosMember() {
  const value = document.getElementById("pos-member").value;
  if (value === "walk-in") return null;
  return members[Number(value.replace("member-", ""))] || null;
}

function getJakartaTime() {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date());
}

function applyMembershipPurchase(member, items) {
  const membershipEntry = [...items]
    .reverse()
    .map(([index, quantity]) => ({ product: products[index], quantity }))
    .find((entry) => entry.product.category === "Membership");
  if (!membershipEntry || !member) return false;

  const currentExpiry = parseIndonesianDate(member.expires);
  const today = getTodayCalendarDate();
  const startDate =
    currentExpiry && currentExpiry >= today ? currentExpiry : today;
  const expiryDate = addMonths(
    startDate,
    membershipEntry.product.durationMonths * membershipEntry.quantity,
  );
  member.plan = membershipEntry.product.name;
  member.expires = formatDate(expiryDate, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  member.status = "Aktif";
  return true;
}

function getTodayCalendarDate() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

function addMonths(date, monthsToAdd) {
  const targetMonth = date.getUTCMonth() + monthsToAdd;
  const targetYear = date.getUTCFullYear() + Math.floor(targetMonth / 12);
  const normalizedMonth = targetMonth % 12;
  const lastDayOfTargetMonth = new Date(
    Date.UTC(targetYear, normalizedMonth + 1, 0),
  ).getUTCDate();
  const day = Math.min(date.getUTCDate(), lastDayOfTargetMonth);
  return new Date(Date.UTC(targetYear, normalizedMonth, day));
}

function parseIndonesianDate(value) {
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
  if (month === undefined) return null;
  return new Date(Date.UTC(Number(match[3]), month, Number(match[1])));
}
function renderTransactions() {
  document.getElementById("transaction-rows").innerHTML = transactions
    .slice(0, 5)
    .map(
      (transaction) =>
        `<tr><td>${transaction.id}</td><td>${escapeHtml(transaction.member)}</td><td>${transaction.time}</td><td>${escapeHtml(transaction.item)}</td><td>${escapeHtml(transaction.method)}</td><td><b>${rupiah(transaction.total)}</b></td><td><span class="badge active">Tercatat</span></td></tr>`,
    )
    .join("");
}
function getWeekDates(offset) {
  const start = new Date(Date.UTC(2026, 11, 8 + offset * 7));
  return Array.from(
    { length: 7 },
    (_, day) => new Date(start.getTime() + day * 86400000),
  );
}
function formatDate(date, options) {
  return new Intl.DateTimeFormat("id-ID", {
    ...options,
    timeZone: "UTC",
  }).format(date);
}
function renderSchedule() {
  const days = getWeekDates(weekOffset);
  document.getElementById("week-label").textContent =
    `${formatDate(days[0], { day: "numeric" })}-${formatDate(days[6], { day: "numeric", month: "long", year: "numeric" })}`;
  const filter = document.getElementById("class-filter").value;
  document.getElementById("calendar").innerHTML = renderCalendar(days, filter);
  document.getElementById("schedule-agenda").innerHTML = renderAgenda(
    days,
    filter,
  );
}
function renderCalendar(days, filter) {
  const headings = days
    .map(
      (day, index) =>
        `<div class="calendar-cell calendar-head ${weekOffset === 0 && index === 1 ? "today" : ""}"><span>${formatDate(day, { weekday: "short" }).replace(".", "").toUpperCase()}</span><strong>${formatDate(day, { day: "numeric" })}</strong></div>`,
    )
    .join("");
  const rows = schedule
    .map(([time, classes], rowIndex) => {
      const cells = Array.from(
        { length: 7 },
        (_, dayIndex) => classes[dayIndex] || "",
      );
      return `<div class="calendar-cell">${time}</div>${cells.map((entry, dayIndex) => renderCalendarCell(entry, filter, rowIndex, dayIndex)).join("")}`;
    })
    .join("");
  return (
    '<div class="calendar-cell calendar-head">WAKTU</div>' + headings + rows
  );
}
function renderCalendarCell(entry, filter, rowIndex, dayIndex) {
  if (!entry) return '<div class="calendar-cell"></div>';
  const [name, coach, seats, color] = entry.split("|");
  if (filter !== "all" && filter !== name)
    return '<div class="calendar-cell"></div>';
  const eventColor = rowIndex === 0 && dayIndex === 2 ? "gold" : color;
  return `<div class="calendar-cell"><div class="calendar-event ${eventColor}"><strong>${name}</strong><small>${coach} · ${seats}</small></div></div>`;
}
function renderAgenda(days, filter) {
  return (
    days
      .map((day, dayIndex) => {
        const classes = schedule.flatMap(([time, entries]) => {
          const entry = entries[dayIndex];
          if (!entry) return [];
          const [name, coach, seats] = entry.split("|");
          return filter === "all" || filter === name
            ? [
                `<div class="agenda-item"><time>${time}</time><span><strong>${escapeHtml(name)}</strong><small>${escapeHtml(coach)} · ${escapeHtml(seats)} peserta</small></span></div>`,
              ]
            : [];
        });
        if (!classes.length) return "";
        const title = `${formatDate(day, { weekday: "long" })}, ${formatDate(day, { day: "numeric", month: "long" })}`;
        return `<section class="agenda-day"><h3>${title}</h3>${classes.join("")}</section>`;
      })
      .join("") || '<p class="empty show">Tidak ada kelas pada filter ini.</p>'
  );
}
function nextMemberId() {
  const lastId = members.reduce(
    (highest, member) =>
      Math.max(highest, Number(member.id?.replace(/\D/g, "")) || 0),
    0,
  );
  return `DM-${String(lastId + 1).padStart(5, "0")}`;
}
function addMember(form) {
  const formData = new FormData(form);
  const fullName = String(formData.get("name")).trim();
  const phone = String(formData.get("phone")).trim();
  const registrationFromPos = form.dataset.source === "pos";
  const plan = registrationFromPos
    ? getMembershipPlanOption(getMembershipItems()[0])
    : String(formData.get("plan"));
  const duplicate = members.find((member) => member.phone === phone);
  if (duplicate) {
    if (form.dataset.source === "pos")
      return finishSaleForExistingMember(duplicate);
    showToast(
      "Nomor telepon sudah terdaftar. Pilih member tersebut di transaksi POS.",
    );
    return false;
  }
  const newMember = {
    id: nextMemberId(),
    name: fullName,
    phone,
    email: String(formData.get("email")).trim(),
    plan,
    joined: formatDate(getTodayCalendarDate(), {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    expires: formatDate(getTodayCalendarDate(), {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    status: "Aktif",
  };
  members.unshift(newMember);
  if (registrationFromPos) return finishSaleForExistingMember(newMember);
  renderMembers();
  renderPosMemberOptions();
  showToast(`${fullName} ditambahkan ke daftar demo.`);
  return true;
}

function finishSaleForExistingMember(member) {
  const entries = [...cart.entries()];
  renderPosMemberOptions();
  document.getElementById("pos-member").value =
    `member-${members.indexOf(member)}`;
  const membershipUpdated = updateMemberPlanFromSale(member, entries);
  completeSale(member, membershipUpdated);
  return true;
}

function updateMemberPlanFromSale(member, entries) {
  const membershipUpdated = applyMembershipPurchase(member, entries);
  if (membershipUpdated) renderMembers();
  return membershipUpdated;
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const viewLink = event.target.closest("[data-view], [data-goto]");
    if (viewLink) {
      event.preventDefault();
      navigate(viewLink.dataset.view || viewLink.dataset.goto);
    }
    const notification = event.target.closest("[data-toast]");
    if (notification) showToast(notification.dataset.toast);
    const modalButton = event.target.closest("[data-modal]");
    if (modalButton)
      document.getElementById(modalButton.dataset.modal).showModal();
    const productButton = event.target.closest("[data-product]");
    if (productButton) addProduct(Number(productButton.dataset.product));
    const quantityButton = event.target.closest("[data-quantity]");
    if (quantityButton)
      changeQuantity(
        Number(quantityButton.dataset.quantity),
        Number(quantityButton.dataset.change),
      );
    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      activeCategory = categoryButton.dataset.category;
      document.querySelectorAll("[data-category]").forEach((button) => {
        const isSelected = button === categoryButton;
        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });
      renderProducts();
    }
    const checkinButton = event.target.closest("[data-checkin]");
    if (checkinButton) recordCheckin(checkinButton.dataset.checkin);
    const weekButton = event.target.closest("[data-week]");
    if (weekButton) {
      weekOffset =
        weekButton.dataset.week === "today"
          ? 0
          : weekOffset + (weekButton.dataset.week === "next" ? 1 : -1);
      renderSchedule();
    }
  });
  document.querySelectorAll(".nav a[data-view]").forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigate(link.dataset.view);
    }),
  );
  document
    .getElementById("member-search")
    .addEventListener("input", renderMembers);
  document
    .getElementById("member-filter")
    .addEventListener("change", renderMembers);
  document
    .getElementById("member-plan-filter")
    .addEventListener("change", renderMembers);
  document
    .getElementById("checkin-search")
    .addEventListener("input", renderCheckinSearch);
  document
    .getElementById("checkin-button")
    .addEventListener("click", renderCheckinSearch);
  document
    .getElementById("checkin-search")
    .addEventListener("keydown", (event) => {
      if (event.key === "Enter") renderCheckinSearch();
    });
  document
    .getElementById("product-search")
    .addEventListener("input", renderProducts);
  document
    .getElementById("chart-range")
    .addEventListener("change", renderRevenueChart);
  document
    .getElementById("report-month")
    .addEventListener("change", renderReport);
  document.getElementById("clear-cart").addEventListener("click", () => {
    cart.clear();
    updateCart();
    showToast("Keranjang dikosongkan.");
  });
  document
    .getElementById("pos-member")
    .addEventListener("change", updateMembershipPrompt);
  document.getElementById("checkout").addEventListener("click", finishSale);
  document.getElementById("pos-member").addEventListener("keydown", (event) => {
    if (
      event.key === "Enter" &&
      hasMembershipInCart() &&
      event.currentTarget.value === "walk-in"
    ) {
      event.preventDefault();
      openMembershipRegistration();
    }
  });
  document
    .getElementById("class-filter")
    .addEventListener("change", renderSchedule);
  document
    .getElementById("menu-toggle")
    .addEventListener("click", openMobileNavigation);
  document
    .getElementById("sidebar-close")
    .addEventListener("click", () => closeMobileNavigation());
  document
    .getElementById("sidebar-backdrop")
    .addEventListener("click", () => closeMobileNavigation());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileNavigation();
    trapNavigationFocus(event);
  });
  document
    .getElementById("close-notice")
    .addEventListener("click", () =>
      document.querySelector(".notice").remove(),
    );
  document.getElementById("member-form").addEventListener("submit", (event) => {
    if (event.submitter && event.submitter.value === "cancel") return;
    event.preventDefault();
    if (addMember(event.currentTarget)) {
      document.getElementById("member-modal").close();
      event.currentTarget.reset();
      resetRegistrationModal();
    }
  });
  document
    .getElementById("member-modal")
    .addEventListener("close", resetRegistrationModal);
  window.addEventListener("hashchange", () =>
    navigate(location.hash.slice(1) || "dashboard"),
  );
}
function initialize() {
  renderMembers();
  renderCheckinLog();
  renderProducts();
  renderPosMemberOptions();
  updateCart();
  renderTransactions();
  renderSchedule();
  bindEvents();
  renderRevenueChart();
  const requestedView = location.hash.slice(1);
  if (requestedView) navigate(requestedView);
}
document.addEventListener("DOMContentLoaded", initialize);
