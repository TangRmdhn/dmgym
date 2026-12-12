import React, { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./icons.jsx";
import {
  CheckinView,
  DashboardView,
  MembersView,
  PosView,
  ReportsView,
  ScheduleView,
  SettingsView,
  UnavailableBranchView,
} from "./views.jsx";
import {
  addMonths,
  branches,
  initials,
  initialCheckins,
  initialMembers,
  initialTransactions,
  isBranchPageAvailable,
  nextMemberId,
  parseIndonesianDate,
  products,
} from "./data.js";
import { can, demoUsers, roleLabel } from "./rbac.js";
import logoUrl from "../assets/dm-fitness-logo.jpg";

const pages = [
  ["dashboard", "Dashboard", "icon-grid"],
  ["members", "Member", "icon-members"],
  ["checkin", "Check-in", "icon-checkin"],
  ["pos", "Kasir / POS", "icon-receipt"],
  ["schedule", "Jadwal kelas", "icon-calendar"],
  ["reports", "Laporan", "icon-chart"],
  ["settings", "Pengaturan", "icon-settings"],
];

const money = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
const nowJakarta = () =>
  new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

export default function App() {
  const initialPage = pages.some(([id]) => id === location.hash.slice(1))
    ? location.hash.slice(1)
    : "dashboard";
  const [page, setPage] = useState(initialPage);
  const [userId, setUserId] = useState(demoUsers[0].id);
  const [branchId, setBranchId] = useState("veteran");
  const [members, setMembers] = useState(initialMembers);
  const [checkins, setCheckins] = useState(initialCheckins);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [toast, setToast] = useState("");
  const [noticeVisible, setNoticeVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [memberModal, setMemberModal] = useState(null);
  const memberDialogRef = useRef(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");
  const [checkinSearch, setCheckinSearch] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [cart, setCart] = useState({});
  const [posMember, setPosMember] = useState("walk-in");
  const [payment, setPayment] = useState("Tunai");
  const [weekOffset, setWeekOffset] = useState(0);
  const [classFilter, setClassFilter] = useState("all");
  const [reportMonth, setReportMonth] = useState("2026-12");
  const [memberForm, setMemberForm] = useState({
    name: "",
    phone: "",
    email: "",
    plan: "Membership bulanan",
  });
  const pageRef = useRef(null);
  const menuTriggerRef = useRef(null);
  const accountRef = useRef(null);
  const accountTriggerRef = useRef(null);
  const toastTimer = useRef(null);
  const sessionUser =
    demoUsers.find((user) => user.id === userId) || demoUsers[0];
  const visiblePages = pages.filter(([id]) => can(sessionUser, id));

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  };

  const navigate = (nextPage) => {
    if (!pages.some(([id]) => id === nextPage)) return;
    if (!can(sessionUser, nextPage)) return;
    setPage(nextPage);
    setMenuOpen(false);
    history.replaceState(null, "", `#${nextPage}`);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const switchUser = (nextUser) => {
    setUserId(nextUser.id);
    setAccountOpen(false);
    setMenuOpen(false);
    if (!can(nextUser, "branches")) {
      setBranchId(nextUser.branchId || "veteran");
    }
    if (!can(nextUser, page)) {
      setPage("dashboard");
      history.replaceState(null, "", "#dashboard");
    }
    notify(`Akun demo: ${nextUser.name} (${roleLabel(nextUser)}).`);
    requestAnimationFrame(() => accountTriggerRef.current?.focus());
  };

  useEffect(() => {
    const onHash = () => {
      const hash = location.hash.slice(1);
      const currentUser = demoUsers.find((user) => user.id === userId);
      if (pages.some(([id]) => id === hash) && can(currentUser, hash)) {
        setPage(hash);
      } else if (pages.some(([id]) => id === hash)) {
        setPage("dashboard");
        history.replaceState(null, "", "#dashboard");
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [userId]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.activeElement;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
      if (event.key === "Tab") {
        const items = document.querySelectorAll("#sidebar a, #sidebar button");
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.querySelector("#sidebar-close")?.focus();
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      if (previous && menuTriggerRef.current) menuTriggerRef.current.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!accountOpen) return;
    const closeOnPointer = (event) => {
      if (!accountRef.current?.contains(event.target)) setAccountOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setAccountOpen(false);
        accountTriggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnPointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnPointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [accountOpen]);

  useEffect(() => {
    pageRef.current?.focus({ preventScroll: true });
  }, [page]);

  useEffect(() => {
    const dialog = memberDialogRef.current;
    if (memberModal && dialog && !dialog.open) dialog.showModal();
    if (!memberModal && dialog?.open) dialog.close();
  }, [memberModal]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const filteredMembers = useMemo(
    () =>
      members.filter((member) => {
        const matchesSearch =
          `${member.name} ${member.phone} ${member.plan} ${member.id}`
            .toLocaleLowerCase("id")
            .includes(search.trim().toLocaleLowerCase("id"));
        const matchesStatus =
          statusFilter === "all" || member.status === statusFilter;
        const matchesPlan =
          planFilter === "all" ||
          member.plan.toLocaleLowerCase("id").includes(planFilter);
        return matchesSearch && matchesStatus && matchesPlan;
      }),
    [members, search, statusFilter, planFilter],
  );

  const foundMembers = useMemo(() => {
    const query = checkinSearch.trim().toLocaleLowerCase("id");
    if (query.length < 2) return [];
    return members
      .filter((member) =>
        `${member.name} ${member.phone}`
          .toLocaleLowerCase("id")
          .includes(query),
      )
      .slice(0, 4);
  }, [members, checkinSearch]);

  const filteredProducts = useMemo(
    () =>
      products
        .map((product, index) => ({ ...product, index }))
        .filter(
          (product) =>
            (category === "Semua" || product.category === category) &&
            product.name
              .toLocaleLowerCase("id")
              .includes(productSearch.trim().toLocaleLowerCase("id")),
        ),
    [category, productSearch],
  );
  const cartEntries = Object.entries(cart).map(([key, quantity]) => ({
    product: products[Number(key)],
    index: Number(key),
    quantity,
  }));
  const cartTotal = cartEntries.reduce(
    (total, entry) => total + entry.product.price * entry.quantity,
    0,
  );
  const membershipEntry = [...cartEntries]
    .reverse()
    .find((entry) => entry.product.category === "Membership");

  const addProduct = (index) => {
    const product = products[index];
    if (
      product.category === "Membership" &&
      cartEntries.some(
        (entry) =>
          entry.product.category === "Membership" && entry.index !== index,
      )
    ) {
      notify("Pilih satu jenis membership per transaksi.");
      return;
    }
    setCart((current) => ({ ...current, [index]: (current[index] || 0) + 1 }));
  };

  const changeQuantity = (index, change) =>
    setCart((current) => {
      const next = { ...current };
      const quantity = (next[index] || 0) + change;
      if (quantity <= 0) delete next[index];
      else next[index] = quantity;
      return next;
    });

  const recordCheckin = (member) => {
    if (member.status === "Expired") {
      notify("Membership kedaluwarsa. Perpanjang sebelum check-in.");
      return;
    }
    const visit = { ...member, time: nowJakarta() };
    setCheckins((current) => [visit, ...current]);
    notify(`${member.name} berhasil check-in.`);
  };

  const openMemberModal = (source = "members") => {
    if (source === "pos" && !membershipEntry) return;
    const plan =
      source === "pos"
        ? getPlan(membershipEntry.product.name)
        : "Membership bulanan";
    setMemberForm({ name: "", phone: "", email: "", plan });
    setMemberModal({ source, plan });
  };

  const finishSale = (member) => {
    const total = cartEntries.reduce(
      (sum, entry) => sum + entry.product.price * entry.quantity,
      0,
    );
    const item = cartEntries
      .map(({ product, quantity }) => `${product.name} ×${quantity}`)
      .join(", ");
    let membershipUpdated = false;
    let updatedMember = member;
    if (member && membershipEntry) {
      const currentExpiry = parseIndonesianDate(member.expires);
      const today = new Date();
      const start =
        currentExpiry && currentExpiry >= today
          ? currentExpiry
          : new Date(
              Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()),
            );
      const expires = addMonths(
        start,
        membershipEntry.product.months * membershipEntry.quantity,
      );
      updatedMember = {
        ...member,
        plan: getPlan(membershipEntry.product.name),
        expires: new Intl.DateTimeFormat("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }).format(expires),
        status: "Aktif",
      };
      membershipUpdated = true;
      setMembers((current) =>
        current.map((person) =>
          person.id === member.id ? updatedMember : person,
        ),
      );
    }
    setTransactions((current) => [
      {
        id: `TRX-${String(328 + current.length - initialTransactions.length).padStart(5, "0")}`,
        member: updatedMember?.name || "Walk-in",
        time: nowJakarta(),
        item,
        method: payment,
        total,
      },
      ...current,
    ]);
    setPosMember(updatedMember ? updatedMember.id : "walk-in");
    setCart({});
    notify(
      `Transaksi ${money(total)} dicatat${membershipUpdated ? " dan membership diperbarui" : ""}. Pembayaran tidak diproses.`,
    );
  };

  function submitMember(event) {
    event.preventDefault();
    const phone = memberForm.phone.trim();
    const duplicate = members.find((member) => member.phone === phone);
    if (duplicate && memberModal?.source !== "pos") {
      notify("Nomor telepon sudah terdaftar.");
      return;
    }
    if (duplicate && memberModal?.source === "pos") {
      setPosMember(duplicate.id);
      finishSale(duplicate);
      setMemberModal(null);
      return;
    }
    const member = duplicate || {
      id: nextMemberId(members),
      name: memberForm.name.trim(),
      phone,
      email: memberForm.email.trim(),
      plan: memberModal?.source === "pos" ? memberModal.plan : memberForm.plan,
      joined: new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date()),
      expires: new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date()),
      status: "Aktif",
    };
    if (!duplicate) setMembers((current) => [member, ...current]);
    if (memberModal?.source === "pos") finishSale(member);
    else notify(`${member.name} ditambahkan.`);
    setMemberModal(null);
  }

  const cartHint = !membershipEntry
    ? "Pilih membership untuk mengaitkannya dengan member."
    : posMember !== "walk-in"
      ? `Membership ${membershipEntry.product.name} untuk member terpilih.`
      : "Pendaftaran member diperlukan untuk membership.";
  const selectedMember = members.find((member) => member.id === posMember);
  const posMemberChange = (value) => setPosMember(value);
  const reportMonthChange = (value) => setReportMonth(value);
  const pageTitle = pages.find(([id]) => id === page)?.[1] || "Dashboard";
  const selectedBranch =
    branches.find((branch) => branch.id === branchId) || branches[0];
  const pageAvailable = isBranchPageAvailable(selectedBranch.id, page);

  return (
    <div className={`shell${sidebarCollapsed ? " rail" : ""}`}>
      <aside
        className={`sidebar${menuOpen ? " open" : ""}`}
        id="sidebar"
        aria-label="Navigasi utama"
        aria-modal={menuOpen || undefined}
        role={menuOpen ? "dialog" : undefined}
      >
        <button
          className="sidebar-close"
          id="sidebar-close"
          aria-label="Tutup navigasi"
          onClick={() => setMenuOpen(false)}
        >
          <Icon name="icon-close" />
        </button>
        <div className="sidebar-head">
          <a
            className="brand"
            href="#dashboard"
            onClick={(event) => {
              event.preventDefault();
              navigate("dashboard");
            }}
          >
            <img src={logoUrl} alt="" />
            <span>
              <strong>DM FITNESS</strong>
              <small>GYM MANAGEMENT</small>
            </span>
          </a>
          <button
            className="rail-toggle"
            type="button"
            aria-label={
              sidebarCollapsed ? "Lebarkan navigasi" : "Ciutkan navigasi"
            }
            aria-controls="sidebar"
            aria-expanded={!sidebarCollapsed}
            onClick={() => setSidebarCollapsed((value) => !value)}
          >
            <Icon
              name={
                sidebarCollapsed ? "icon-chevron-right" : "icon-chevron-left"
              }
            />
          </button>
        </div>
        {can(sessionUser, "branches") ? (
          <div className="branch">
            <span className="branch-mark" aria-hidden="true">
              <Icon name="icon-location" size="sm" />
            </span>
            <label htmlFor="branch-select">
              <small>LOKASI AKTIF</small>
              <select
                id="branch-select"
                value={branchId}
                onChange={(event) => {
                  setBranchId(event.target.value);
                  setMenuOpen(false);
                }}
                aria-label="Pilih cabang"
              >
                <option value="veteran">Veteran</option>
                <option value="gajah-mada">Gajah Mada</option>
                <option value="setiabudi">Setiabudi</option>
              </select>
            </label>
            <Icon
              name="icon-chevron-down"
              className="branch-chevron"
              size="sm"
            />
          </div>
        ) : (
          <div className="branch branch--locked">
            <span className="branch-mark" aria-hidden="true">
              <Icon name="icon-location" size="sm" />
            </span>
            <div>
              <small>LOKASI</small>
              <strong>{selectedBranch.name}</strong>
            </div>
          </div>
        )}
        {can(sessionUser, "branches") ? (
          <button
            className="branch-compact"
            type="button"
            title={`Ganti cabang: ${selectedBranch.name}`}
            aria-label={`Ganti cabang: ${selectedBranch.name}`}
            onClick={() => {
              setSidebarCollapsed(false);
              requestAnimationFrame(() =>
                document.querySelector("#branch-select")?.focus(),
              );
            }}
          >
            <span className="branch-mark" aria-hidden="true">
              <Icon name="icon-location" size="sm" />
            </span>
          </button>
        ) : (
          <div
            className="branch-compact branch-compact--static"
            title={`Lokasi aktif: ${selectedBranch.name}`}
            role="img"
            aria-label={`Lokasi aktif: ${selectedBranch.name}`}
          >
            <span className="branch-mark" aria-hidden="true">
              <Icon name="icon-location" size="sm" />
            </span>
          </div>
        )}
        <nav className="nav" aria-label="Navigasi utama">
          <p>MENU</p>
          {visiblePages.map(([id, label, icon]) => (
            <a
              key={id}
              href={`#${id}`}
              data-view={id}
              title={label}
              className={page === id ? "active" : ""}
              aria-current={page === id ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                navigate(id);
              }}
            >
              <Icon name={icon} />
              <span className="nav-label">{label}</span>
              {id === "members" && (
                <i>{selectedBranch.activeMembers.toLocaleString("id-ID")}</i>
              )}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="profile-wrap" ref={accountRef}>
            <button
              className="profile"
              type="button"
              ref={accountTriggerRef}
              aria-label={`Akun demo ${sessionUser.name}, ${roleLabel(sessionUser)}`}
              aria-haspopup="true"
              aria-expanded={accountOpen}
              aria-controls={accountOpen ? "account-menu" : undefined}
              onClick={() => setAccountOpen((value) => !value)}
            >
              <b
                className={`avatar${sessionUser.role === "owner" ? " gold" : ""}`}
              >
                {initials(sessionUser.name)}
              </b>
              <span>
                <strong>{sessionUser.name}</strong>
                <small>{roleLabel(sessionUser)}</small>
              </span>
              <Icon
                name="icon-chevron-down"
                size="sm"
                className="profile-chevron"
              />
            </button>
            {accountOpen && (
              <div
                className="account-menu"
                id="account-menu"
                role="group"
                aria-label="Pilih akun demo"
              >
                <p>AKUN DEMO</p>
                {demoUsers.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    className="account-row"
                    aria-current={
                      user.id === sessionUser.id ? "true" : undefined
                    }
                    onClick={() => switchUser(user)}
                  >
                    <b
                      className={`avatar${user.role === "owner" ? " gold" : ""}`}
                    >
                      {initials(user.name)}
                    </b>
                    <span>
                      <strong>{user.name}</strong>
                      <small>
                        {roleLabel(user)}
                        {user.branchId
                          ? ` · ${branches.find((branch) => branch.id === user.branchId)?.name ?? "Veteran"}`
                          : " · Semua cabang"}
                      </small>
                    </span>
                    {user.id === sessionUser.id && (
                      <Icon name="icon-check" size="sm" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
      {menuOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Tutup navigasi"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <main className="main" inert={menuOpen || undefined}>
        <header className="topbar">
          <button
            ref={menuTriggerRef}
            className="menu-toggle"
            id="menu-toggle"
            aria-label="Buka navigasi"
            aria-controls="sidebar"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="icon-menu" />
          </button>
          <div className="crumb">
            DM Fitness <span>/</span> <strong>{pageTitle}</strong>
          </div>
          <div className="top-actions">
            <button
              className="icon-button"
              aria-label="Notifikasi"
              onClick={() => notify("Tidak ada notifikasi baru.")}
            >
              <Icon name="icon-bell" />
            </button>
            <span className="today">9 Des 2026</span>
          </div>
        </header>
        <div className="content">
          {page === "dashboard" && noticeVisible && (
            <div className="notice">
              <strong>Data contoh</strong>
              <span>
                Perubahan hanya berlaku selama sesi ini. Pembayaran dan QR tidak
                diproses.
              </span>
              <button
                aria-label="Tutup pemberitahuan"
                onClick={() => setNoticeVisible(false)}
              >
                <Icon name="icon-close" />
              </button>
            </div>
          )}
          <section
            className="view active"
            id={`view-${page}`}
            data-title={pageTitle}
            ref={pageRef}
            tabIndex={-1}
          >
            {!pageAvailable && (
              <UnavailableBranchView
                branch={selectedBranch.name}
                page={pageTitle}
              />
            )}
            {pageAvailable && page === "dashboard" && (
              <DashboardView
                branch={selectedBranch}
                navigate={navigate}
                checkins={checkins}
                user={sessionUser}
              />
            )}
            {pageAvailable && page === "members" && (
              <MembersView
                members={members}
                filteredMembers={filteredMembers}
                search={search}
                setSearch={setSearch}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                planFilter={planFilter}
                setPlanFilter={setPlanFilter}
                onAdd={() => openMemberModal()}
                notify={notify}
              />
            )}
            {pageAvailable && page === "checkin" && (
              <CheckinView
                checkins={checkins}
                total={
                  86 + Math.max(0, checkins.length - initialCheckins.length)
                }
                query={checkinSearch}
                setQuery={setCheckinSearch}
                found={foundMembers}
                onCheckin={recordCheckin}
              />
            )}
            {pageAvailable && page === "pos" && (
              <PosView
                products={filteredProducts}
                categories={["Semua", "Membership", "Produk", "Kelas"]}
                category={category}
                setCategory={setCategory}
                search={productSearch}
                setSearch={setProductSearch}
                onAddProduct={addProduct}
                cart={cartEntries}
                total={cartTotal}
                onChangeQuantity={changeQuantity}
                member={selectedMember}
                members={members}
                posMember={posMember}
                setPosMember={posMemberChange}
                payment={payment}
                setPayment={setPayment}
                hint={cartHint}
                onClear={() => {
                  setCart({});
                  notify("Keranjang dikosongkan.");
                }}
                onCheckout={() => {
                  if (!cartEntries.length) return;
                  if (membershipEntry && !selectedMember)
                    openMemberModal("pos");
                  else finishSale(selectedMember);
                }}
                transactions={transactions}
                navigate={navigate}
              />
            )}
            {pageAvailable && page === "schedule" && (
              <ScheduleView
                weekOffset={weekOffset}
                setWeekOffset={setWeekOffset}
                filter={classFilter}
                setFilter={setClassFilter}
                notify={notify}
              />
            )}
            {pageAvailable && page === "reports" && (
              <ReportsView
                month={reportMonth}
                setMonth={reportMonthChange}
                notify={notify}
                branchId={branchId}
                branchName={selectedBranch.name}
                user={sessionUser}
              />
            )}
            {pageAvailable && page === "settings" && (
              <SettingsView notify={notify} user={sessionUser} />
            )}
          </section>
        </div>
      </main>
      <div
        className={`toast${toast ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
      {memberModal && (
        <dialog
          ref={memberDialogRef}
          className="member-dialog"
          aria-labelledby="member-modal-title"
          onCancel={(event) => {
            event.preventDefault();
            setMemberModal(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setMemberModal(null);
          }}
        >
          <form onSubmit={submitMember}>
            <div className="modal-head">
              <div>
                <h2 id="member-modal-title">
                  {memberModal.source === "pos"
                    ? "Daftarkan member"
                    : "Tambah member"}
                </h2>
              </div>
              <button
                type="button"
                className="quiet"
                aria-label="Tutup"
                onClick={() => setMemberModal(null)}
              >
                <Icon name="icon-close" />
              </button>
            </div>
            <div className="form-grid">
              <label>
                Nama lengkap
                <input
                  name="name"
                  required
                  value={memberForm.name}
                  onChange={(event) =>
                    setMemberForm({ ...memberForm, name: event.target.value })
                  }
                  placeholder="Nama member"
                />
              </label>
              <label>
                Nomor telepon
                <input
                  name="phone"
                  required
                  value={memberForm.phone}
                  onChange={(event) =>
                    setMemberForm({ ...memberForm, phone: event.target.value })
                  }
                  placeholder="08xx-xxxx-xxxx"
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={memberForm.email}
                  onChange={(event) =>
                    setMemberForm({ ...memberForm, email: event.target.value })
                  }
                  placeholder="nama@email.com"
                />
              </label>
              <label>
                Paket membership
                <select
                  name="plan"
                  value={memberForm.plan}
                  disabled={memberModal.source === "pos"}
                  onChange={(event) =>
                    setMemberForm({ ...memberForm, plan: event.target.value })
                  }
                >
                  <option>Membership bulanan</option>
                  <option>Membership 3 bulan</option>
                  <option>All-branch tahunan</option>
                </select>
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="ui-button ui-button--secondary"
                onClick={() => setMemberModal(null)}
              >
                Batal
              </button>
              <button className="ui-button ui-button--primary">
                {memberModal.source === "pos"
                  ? "Daftarkan & catat"
                  : "Simpan member"}
              </button>
            </div>
          </form>
        </dialog>
      )}
    </div>
  );
}

function getPlan(name) {
  return {
    "Membership Bulanan": "Membership bulanan",
    "Membership 3 Bulan": "Membership 3 bulan",
    "All-Branch Tahunan": "All-branch tahunan",
  }[name];
}
