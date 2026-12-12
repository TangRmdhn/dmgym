import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  branches,
  formatDate,
  getJakartaDate,
  getJakartaTime,
  getBranchMonthChange,
  getBranchRevenue,
  getWeekDates,
  initials,
  reportPeriods,
  revenuePeriods,
  rupiah,
  schedule,
  statusClass,
} from "./data.js";
import { Icon } from "./icons.jsx";
import { can } from "./rbac.js";

const PageHead = ({ title, action }) => (
  <div className="page-head">
    <div>
      <h1>{title}</h1>
    </div>
    {action}
  </div>
);
const Status = ({ value }) => (
  <span className={`badge ${statusClass(value)}`}>{value}</span>
);
const Avatar = ({ name, gold = false }) => (
  <b className={`avatar${gold ? " gold" : ""}`}>{initials(name)}</b>
);
const SearchBox = ({ value, onChange, placeholder, label, className = "" }) => (
  <label className={`search ${className}`}>
    <Icon name="icon-search" />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={label}
      placeholder={placeholder}
    />
  </label>
);
const Metric = ({ label, value, icon, children }) => (
  <article className="metric">
    <div className="metric-head">
      <span>{label}</span>
      <Icon name={icon} size="sm" />
    </div>
    <strong>{value}</strong>
    {children}
  </article>
);
const Trend = ({ children }) => (
  <small className="up">
    <Icon name="icon-arrow-up-right" size="sm" />
    <span>{children}</span>
  </small>
);

export function DashboardView({ branch, navigate, checkins, user }) {
  const [range, setRange] = useState("30");
  const period = revenuePeriods[range];
  const isVeteran = branch.id === "veteran";
  const showRevenue = can(user, "revenue");
  const firstName = user.name.split(" ")[0];
  const branchRevenue = showRevenue
    ? getBranchRevenue(branch.id, "2026-12")
    : null;
  const branchRevenueChange = showRevenue
    ? getBranchMonthChange(branch.id, "2026-12")
    : null;
  const expiry = [
    ["Nadia Putri", "Bulanan", "Hari ini", "Hari ini", "warn"],
    ["Raka Mahendra", "3 bulan", "12 Des", "3 hari", "warn"],
    ["Siti Ananda", "All-branch", "15 Des", "6 hari", "info"],
  ];
  return (
    <>
      <PageHead
        title={isVeteran ? `Pagi, ${firstName}` : `Ringkasan ${branch.name}`}
      />
      {isVeteran && (
        <div className="ops-shortcuts" aria-label="Tugas hari ini">
          <a
            href="#checkin"
            onClick={(event) => {
              event.preventDefault();
              navigate("checkin");
            }}
          >
            <span>
              <Icon name="icon-checkin" />
            </span>
            <strong>Check-in</strong>
            <small>Mulai layani member</small>
          </a>
          <a
            href="#members"
            onClick={(event) => {
              event.preventDefault();
              navigate("members");
            }}
          >
            <span>
              <Icon name="icon-clock" />
            </span>
            <strong>Membership habis</strong>
            <small>14 perlu dihubungi</small>
          </a>
          <a
            href="#schedule"
            onClick={(event) => {
              event.preventDefault();
              navigate("schedule");
            }}
          >
            <span>
              <Icon name="icon-calendar" />
            </span>
            <strong>Boxing</strong>
            <small>11.30 · 8 dari 12 peserta</small>
          </a>
        </div>
      )}
      <div className={`metrics${showRevenue ? "" : " metrics--compact"}`}>
        {isVeteran ? (
          <>
            <Metric label="Member aktif" value="1.284" icon="icon-members">
              <Trend>8,4% dibanding bulan lalu</Trend>
            </Metric>
            <Metric
              label="Check-in hari ini"
              value={86 + Math.max(0, checkins.length - 4)}
              icon="icon-checkin"
            >
              <Trend>12,1% dari Selasa lalu</Trend>
            </Metric>
            {showRevenue && (
              <Metric
                label={`Pendapatan ${branch.name}`}
                value={
                  <span className="currency">
                    Rp 42,8 <small>jt</small>
                  </span>
                }
                icon="icon-wallet"
              >
                <Trend>6,2% dibanding bulan lalu</Trend>
              </Metric>
            )}
            <Metric label="Habis dalam 7 hari" value="14" icon="icon-clock">
              <a
                className="metric-link"
                href="#members"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("members");
                }}
              >
                Tinjau <Icon name="icon-arrow-right" size="sm" />
              </a>
            </Metric>
          </>
        ) : (
          <>
            <Metric
              label="Member aktif"
              value={branch.activeMembers.toLocaleString("id-ID")}
              icon="icon-members"
            />
            {showRevenue && (
              <Metric
                label={`Pendapatan ${branch.name}`}
                value={
                  <span className="currency">
                    Rp {branchRevenue.toFixed(1).replace(".", ",")}{" "}
                    <small>jt</small>
                  </span>
                }
                icon="icon-wallet"
              >
                {branchRevenueChange && <Trend>{branchRevenueChange}</Trend>}
              </Metric>
            )}
          </>
        )}
      </div>
      {isVeteran ? (
        <div className={`dash-grid${showRevenue ? "" : " dash-grid--single"}`}>
          {showRevenue && (
            <article className="panel revenue">
              <div className="panel-head">
                <div>
                  <h2>Pendapatan</h2>
                </div>
                <label className="sr-only" htmlFor="chart-range">
                  Rentang grafik
                </label>
                <select
                  className="ui-select"
                  id="chart-range"
                  value={range}
                  onChange={(event) => setRange(event.target.value)}
                >
                  <option value="30">30 hari</option>
                  <option value="7">7 hari</option>
                  <option value="12">12 bulan</option>
                </select>
              </div>
              <div className="legend">
                <span>
                  <i className="dot gold-dot" />
                  Periode ini
                </span>
                <span>
                  <i className="dot gray-dot" />
                  Periode lalu
                </span>
                <b>{period.change}</b>
              </div>
              <p className="sr-only" id="revenue-summary">
                Grafik pendapatan {branch.name}. Perubahan {period.change} dari
                periode pembanding.
              </p>
              <div className="chart">
                <div className="ylabels">
                  {period.values
                    .slice()
                    .reverse()
                    .map((value) => (
                      <span key={value}>{value}</span>
                    ))}
                </div>
                <svg
                  viewBox="0 0 720 220"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Grafik pendapatan"
                  aria-describedby="revenue-summary"
                >
                  <defs>
                    <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0"
                        stopColor="var(--gold-500)"
                        stopOpacity=".28"
                      />
                      <stop
                        offset="1"
                        stopColor="var(--gold-500)"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <g className="gridlines">
                    <path d="M0 12H720M0 60H720M0 108H720M0 156H720M0 204H720" />
                  </g>
                  <path className="prev-line" d={period.previous} />
                  <path className="area" d={`${period.line}L720 204H0Z`} />
                  <path className="line" d={period.line} />
                </svg>
              </div>
              <div className="xlabels">
                {period.labels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
              <div className="chart-foot">
                <span>Veteran</span>
                <a
                  href="#reports"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate("reports");
                  }}
                >
                  Laporan <Icon name="icon-arrow-right" size="sm" />
                </a>
              </div>
            </article>
          )}
          <article
            className={`panel activity${showRevenue ? "" : " activity--wide"}`}
          >
            <div className="panel-head">
              <h2>Aktivitas terbaru</h2>
            </div>
            <div className="activity-list">
              <Activity
                icon="icon-checkin"
                title="Nadia Putri check-in"
                detail="Membership bulanan · area gym"
                time="10:42"
              />
              <Activity
                icon="icon-wallet"
                color="blue"
                title="Membership terjual"
                detail="Raka Mahendra · Rp 450.000"
                time="10:18"
              />
              <Activity
                icon="icon-user-plus"
                color="green"
                title="Member baru"
                detail="Sarah Amelia · Andi"
                time="09:56"
              />
              <Activity
                icon="icon-calendar"
                color="purple"
                title="Kelas Zumba dimulai"
                detail="Coach Maya · Studio A"
                time="09:30"
              />
            </div>
          </article>
        </div>
      ) : showRevenue ? (
        <>
          <p className="branch-data-note">
            Ringkasan terbatas pada data cabang yang tersedia.
          </p>
          <article className="panel branch-performance">
            <div className="panel-head">
              <h2>Performa cabang</h2>
            </div>
            <div className="branch-stats">
              {branches.map((item, index) => (
                <div key={item.id}>
                  <span className="rank">0{index + 1}</span>
                  <span>
                    <b>{item.name}</b>
                    <small>
                      {item.activeMembers.toLocaleString("id-ID")} member aktif
                    </small>
                  </span>
                  <strong>
                    Rp{" "}
                    {getBranchRevenue(item.id, "2026-12")
                      .toFixed(1)
                      .replace(".", ",")}{" "}
                    jt
                  </strong>
                </div>
              ))}
            </div>
          </article>
        </>
      ) : (
        <p className="branch-data-note">
          Ringkasan cabang belum tersedia untuk akun ini.
        </p>
      )}
      {isVeteran && (
        <div className="lower-grid">
          <article className="panel">
            <div className="panel-head">
              <h2>Membership segera habis</h2>
              <a
                href="#members"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("members");
                }}
              >
                Semua member <Icon name="icon-arrow-right" size="sm" />
              </a>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>MEMBER</th>
                    <th>PAKET</th>
                    <th>BERAKHIR</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {expiry.map(([name, plan, date, status, type]) => (
                    <tr key={name}>
                      <td>
                        <b>{name}</b>
                      </td>
                      <td>{plan}</td>
                      <td>{date}</td>
                      <td>
                        <span className={`badge ${type}`}>{status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
          <article className="panel">
            <div className="panel-head">
              <h2>Kelas berikutnya</h2>
              <a
                href="#schedule"
                onClick={(event) => {
                  event.preventDefault();
                  navigate("schedule");
                }}
              >
                Jadwal <Icon name="icon-arrow-right" size="sm" />
              </a>
            </div>
            <div className="next-class">
              <span className="timebox">
                11:30<small>45 mnt</small>
              </span>
              <span>
                <strong>Boxing Fundamentals</strong>
                <small>Coach Aditya · Studio B</small>
                <small>8 / 12 peserta</small>
              </span>
            </div>
            <div className="next-class">
              <span className="timebox bluebox">
                13:00<small>60 mnt</small>
              </span>
              <span>
                <strong>Aerofitness</strong>
                <small>Coach Maya · Studio A</small>
                <small>14 / 20 peserta</small>
              </span>
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export function UnavailableBranchView({ branch, page }) {
  return (
    <>
      <PageHead title={page} />
      <article className="panel branch-unavailable">
        <Icon name="icon-info" />
        <div>
          <h2>Data belum tersedia</h2>
          <p>
            Belum ada data {page.toLocaleLowerCase("id")} untuk cabang {branch}.
          </p>
          <p>Pilih Veteran untuk melihat demo operasional lengkap.</p>
        </div>
      </article>
    </>
  );
}

function Activity({ icon, color = "", title, detail, time }) {
  return (
    <div className="activity-row">
      <b className={`activity-icon ${color}`}>
        <Icon name={icon} />
      </b>
      <span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <time>{time}</time>
    </div>
  );
}

export function MembersView({
  members,
  filteredMembers,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  planFilter,
  setPlanFilter,
  onAdd,
  notify,
}) {
  const expiring = members.filter(
    (member) => member.status === "Segera habis",
  ).length;
  const expired = members.filter(
    (member) => member.status === "Expired",
  ).length;
  return (
    <>
      <PageHead
        title="Member"
        action={
          <button className="ui-button ui-button--primary" onClick={onAdd}>
            <Icon name="icon-plus" />
            Tambah member
          </button>
        }
      />
      <div className="metrics">
        <MiniStat
          label="Total member"
          value="1.284"
          detail="+32 bulan ini"
          tone="up"
        />
        <MiniStat label="Aktif" value="1.106" detail="86,1% dari total" />
        <MiniStat
          label="Segera habis"
          value={14 + Math.max(0, expiring - 3)}
          detail="Dalam 7 hari"
        />
        <MiniStat
          label="Expired"
          value={164 + Math.max(0, expired - 2)}
          detail="Perlu follow-up"
        />
      </div>
      <article className="panel table-panel">
        <div className="toolbar">
          <SearchBox
            value={search}
            onChange={setSearch}
            placeholder="Nama atau nomor telepon"
            label="Cari member berdasarkan nama, telepon, atau paket"
          />
          <label className="sr-only" htmlFor="member-filter">
            Status
          </label>
          <select
            className="ui-select"
            id="member-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">Semua status</option>
            <option>Aktif</option>
            <option>Segera habis</option>
            <option>Expired</option>
          </select>
          <label className="sr-only" htmlFor="member-plan-filter">
            Paket
          </label>
          <select
            className="ui-select"
            id="member-plan-filter"
            value={planFilter}
            onChange={(event) => setPlanFilter(event.target.value)}
          >
            <option value="all">Semua paket</option>
            <option value="bulanan">Bulanan</option>
            <option value="3 bulan">3 bulan</option>
            <option value="all-branch">All-branch</option>
          </select>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>MEMBER</th>
                <th>TELEPON</th>
                <th>PAKET</th>
                <th>BERGABUNG</th>
                <th>BERLAKU SAMPAI</th>
                <th>STATUS</th>
                <th>
                  <span className="sr-only">Aksi</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td>
                    <b>{member.name}</b>
                    <small className="cell-sub">{member.id}</small>
                  </td>
                  <td>{member.phone}</td>
                  <td>{member.plan}</td>
                  <td>{member.joined}</td>
                  <td>{member.expires}</td>
                  <td>
                    <Status value={member.status} />
                  </td>
                  <td>
                    <button
                      className="text-button member-detail"
                      aria-label={`Detail ${member.name}`}
                      onClick={() =>
                        notify(`Member: ${member.name}, ${member.plan}.`)
                      }
                    >
                      <Icon name="icon-more" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={`empty${filteredMembers.length ? "" : " show"}`}>
            Tidak ada member yang cocok.
          </div>
        </div>
        <div className="table-footer">
          <span aria-live="polite">
            {filteredMembers.length} dari {members.length} member
          </span>
        </div>
      </article>
    </>
  );
}
function MiniStat({ label, value, detail, tone }) {
  return (
    <article className="metric">
      <div className="metric-head">
        <span>{label}</span>
      </div>
      <strong>{value}</strong>
      <small className={tone}>{detail}</small>
    </article>
  );
}

export function CheckinView({
  checkins,
  total,
  query,
  setQuery,
  found,
  onCheckin,
}) {
  const visibleLog = checkins.slice(0, 5);
  return (
    <>
      <PageHead title="Check-in" />
      <div className="check-layout">
        <div>
          <article className="panel check-card">
            <div className="check-emblem">
              <Icon name="icon-checkin" />
            </div>
            <h2>Cari member</h2>
            <div className="check-search">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.preventDefault();
                }}
                type="search"
                aria-label="Cari member untuk check-in berdasarkan nama atau nomor telepon"
                placeholder="Nama atau nomor telepon"
              />
            </div>
            {query.trim().length > 0 && query.trim().length < 2 ? (
              <small className="helper">Masukkan minimal 2 karakter.</small>
            ) : query.trim().length >= 2 && found.length === 0 ? (
              <small className="muted">Member tidak ditemukan.</small>
            ) : (
              query.trim().length >= 2 && (
                <div className="check-results">
                  {found.map((member) => (
                    <div className="result-card" key={member.id}>
                      <Avatar name={member.name} gold />
                      <span>
                        <strong>{member.name}</strong>
                        <small>
                          {member.plan} · {member.phone}
                        </small>
                      </span>
                      <Status value={member.status} />
                      <button
                        className="ui-button ui-button--primary"
                        onClick={() => onCheckin(member)}
                      >
                        Check-in
                      </button>
                    </div>
                  ))}
                </div>
              )
            )}
          </article>
          <article className="panel log-panel">
            <div className="panel-head">
              <h2>Check-in terbaru</h2>
              <span className="panel-count">{visibleLog.length} kunjungan</span>
            </div>
            <div className="log-list">
              {visibleLog.map((member, index) => (
                <div
                  className="log-row"
                  key={`${member.name}-${member.time}-${index}`}
                >
                  <time>{member.time}</time>
                  <span className="log-person">
                    <b>{member.name}</b>
                    <small>{member.plan}</small>
                  </span>
                  <Status value={member.status} />
                </div>
              ))}
            </div>
          </article>
        </div>
        <aside className="panel check-summary">
          <p>HARI INI</p>
          <strong>{total}</strong>
          <span>kunjungan</span>
          <hr />
          <div>
            <span>Rata-rata bulan ini</span>
            <b>79 / hari</b>
          </div>
          <div>
            <span>Jam tersibuk</span>
            <b>18.00-19.00</b>
          </div>
        </aside>
      </div>
    </>
  );
}

export function PosView({
  products,
  categories,
  category,
  setCategory,
  search,
  setSearch,
  onAddProduct,
  cart,
  total,
  onChangeQuantity,
  member,
  members,
  posMember,
  setPosMember,
  payment,
  setPayment,
  hint,
  onClear,
  onCheckout,
  transactions,
  navigate,
}) {
  return (
    <>
      <PageHead title="Kasir / POS" />
      <div className="pos-layout">
        <article className="panel">
          <div className="panel-head">
            <h2>Produk</h2>
            <SearchBox
              className="product-search"
              value={search}
              onChange={setSearch}
              placeholder="Cari produk"
              label="Cari produk kasir"
            />
          </div>
          <div
            className="category-tabs"
            role="group"
            aria-label="Kategori produk"
          >
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "selected" : ""}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="product-grid" aria-live="polite">
            {products.map((product) => (
              <button
                className="product-card"
                key={product.index}
                onClick={() => onAddProduct(product.index)}
              >
                <span className="product-symbol">
                  <Icon name={product.icon} />
                </span>
                <strong>{product.name}</strong>
                <small>{rupiah(product.price)}</small>
              </button>
            ))}
            {products.length === 0 && (
              <p className="empty show">Produk tidak ditemukan.</p>
            )}
          </div>
        </article>
        <aside className="panel cart">
          <div className="panel-head">
            <h2>Transaksi baru</h2>
            <button className="text-button" onClick={onClear}>
              Kosongkan
            </button>
          </div>
          <div className="pos-member-field">
            <label className="field-label" htmlFor="pos-member">
              Member
            </label>
            <select
              className="ui-select"
              id="pos-member"
              value={posMember}
              onChange={(event) => setPosMember(event.target.value)}
            >
              <option value="walk-in">Walk-in / non-member</option>
              {members.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name} · {person.phone}
                </option>
              ))}
            </select>
            {cart.some((entry) => entry.product.category === "Membership") && (
              <small className="helper">{hint}</small>
            )}
          </div>
          <div className="cart-items">
            {cart.length ? (
              cart.map(({ product, index, quantity }) => (
                <div className="cart-item" key={index}>
                  <span>
                    <strong>{product.name}</strong>
                    <small>{rupiah(product.price)} / item</small>
                  </span>
                  <span className="quantity">
                    <button
                      onClick={() => onChangeQuantity(index, -1)}
                      aria-label={`Kurangi ${product.name}`}
                    >
                      <Icon name="icon-minus" size="sm" />
                    </button>
                    <b>{quantity}</b>
                    <button
                      onClick={() => onChangeQuantity(index, 1)}
                      aria-label={`Tambah ${product.name}`}
                    >
                      <Icon name="icon-plus" size="sm" />
                    </button>
                  </span>
                  <strong>{rupiah(product.price * quantity)}</strong>
                </div>
              ))
            ) : (
              <div className="cart-empty">Keranjang masih kosong.</div>
            )}
          </div>
          <div className="cart-sum">
            <div>
              <span>Subtotal</span>
              <b>{rupiah(total)}</b>
            </div>
            <div className="grand">
              <span>Total</span>
              <b>{rupiah(total)}</b>
            </div>
          </div>
          <label className="field-label" htmlFor="payment">
            Metode pembayaran
          </label>
          <select
            className="ui-select"
            id="payment"
            value={payment}
            onChange={(event) => setPayment(event.target.value)}
          >
            <option>Tunai</option>
            <option>Transfer bank</option>
            <option>QRIS</option>
          </select>
          <button
            className="ui-button ui-button--primary checkout"
            disabled={!cart.length}
            onClick={onCheckout}
          >
            {cart.some((entry) => entry.product.category === "Membership") &&
            !member
              ? "Daftarkan member & lanjutkan"
              : "Catat transaksi"}
          </button>
        </aside>
      </div>
      <article className="panel transactions">
        <div className="panel-head">
          <h2>Transaksi terbaru</h2>
          <a
            href="#reports"
            onClick={(event) => {
              event.preventDefault();
              navigate("reports");
            }}
          >
            Laporan <Icon name="icon-arrow-right" size="sm" />
          </a>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>NO. TRANSAKSI</th>
                <th>MEMBER</th>
                <th>WAKTU</th>
                <th>ITEM</th>
                <th>METODE</th>
                <th>TOTAL</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.id}</td>
                  <td>{transaction.member}</td>
                  <td>{transaction.time}</td>
                  <td>{transaction.item}</td>
                  <td>{transaction.method}</td>
                  <td>
                    <b>{rupiah(transaction.total)}</b>
                  </td>
                  <td>
                    <span className="badge active">Tercatat</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </>
  );
}

export function ScheduleView({
  weekOffset,
  setWeekOffset,
  filter,
  setFilter,
  notify,
}) {
  const [now, setNow] = useState(() => new Date());
  const days = getWeekDates(weekOffset, now);
  const today = getJakartaDate(now);
  const todayIndex = days.findIndex(
    (day) => day.toISOString().slice(0, 10) === today,
  );
  const defaultClassDate = days[todayIndex >= 0 ? todayIndex : 0]
    .toISOString()
    .slice(0, 10);
  const [classModalOpen, setClassModalOpen] = useState(false);
  const [addedClasses, setAddedClasses] = useState([]);
  const [classForm, setClassForm] = useState({
    name: "Zumba",
    coach: "",
    date: defaultClassDate,
    time: getJakartaTime(),
    capacity: "20",
  });
  const dialogRef = useRef(null);
  const addTriggerRef = useRef(null);
  const dialogWasOpen = useRef(false);
  const baseScheduleClasses = useMemo(
    () =>
      schedule.map(([time, entries], rowIndex) => [
        time,
        entries.map((entry, dayIndex) => {
          if (!entry) return null;
          const [name, coach, seats, color] = entry.split("|");
          if (filter !== "all" && filter !== name) return null;
          return {
            name,
            coach,
            seats,
            color: rowIndex === 0 && dayIndex === 2 ? "gold" : color,
          };
        }),
      ]),
    [filter],
  );
  const scheduleClasses = useMemo(() => {
    const rows = new Map(
      baseScheduleClasses.map(([time, entries]) => [time, [...entries]]),
    );
    addedClasses.forEach((added) => {
      const dayIndex = days.findIndex(
        (day) => day.toISOString().slice(0, 10) === added.date,
      );
      if (dayIndex < 0 || (filter !== "all" && filter !== added.name)) return;
      const time = added.time.replace(":", ".");
      if (!rows.has(time)) rows.set(time, Array(7).fill(null));
      rows.get(time)[dayIndex] = {
        name: added.name,
        coach: added.coach,
        seats: `Kapasitas ${added.capacity}`,
        color: added.color,
      };
    });
    return [...rows.entries()].sort(
      ([first], [second]) =>
        Number(first.replace(".", "")) - Number(second.replace(".", "")),
    );
  }, [addedClasses, baseScheduleClasses, days, filter]);
  const weekLabel = `${formatDate(days[0], { day: "numeric" })}-${formatDate(days[6], { day: "numeric", month: "long", year: "numeric" })}`;
  const agendaIsEmpty = !scheduleClasses.some(([, entries]) =>
    entries.some(Boolean),
  );

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (classModalOpen && dialog && !dialog.open) {
      dialog.showModal();
      dialog.querySelector("select")?.focus();
      dialogWasOpen.current = true;
    } else if (!classModalOpen && dialogWasOpen.current) {
      if (dialog?.open) dialog.close();
      addTriggerRef.current?.focus();
      dialogWasOpen.current = false;
    }
  }, [classModalOpen]);

  const openClassDialog = () => {
    const current = new Date();
    setNow(current);
    setClassForm({
      name: "Zumba",
      coach: "",
      date: defaultClassDate,
      time: getJakartaTime(current),
      capacity: "20",
    });
    setClassModalOpen(true);
  };

  const updateClassForm = (field, value) =>
    setClassForm((current) => ({ ...current, [field]: value }));

  const submitClass = (event) => {
    event.preventDefault();
    const dayIndex = days.findIndex(
      (day) => day.toISOString().slice(0, 10) === classForm.date,
    );
    if (dayIndex < 0) {
      notify("Pilih tanggal dalam minggu yang sedang ditampilkan.");
      return;
    }
    const timeSlot = classForm.time.replace(":", ".");
    const hasExistingClass =
      schedule.some(
        ([time, entries]) => time === timeSlot && Boolean(entries[dayIndex]),
      ) ||
      addedClasses.some(
        (item) => item.date === classForm.date && item.time === classForm.time,
      );
    if (hasExistingClass) {
      notify("Waktu tersebut sudah memiliki kelas demo.");
      return;
    }
    const [hours, minutes] = classForm.time.split(":").map(Number);
    const sessionMinute = hours * 60 + minutes;
    const hasCoachConflict =
      schedule.some(([time, entries]) => {
        const entry = entries[dayIndex];
        if (!entry) return false;
        const [, coach] = entry.split("|");
        const [existingHour, existingMinute] = time.split(".").map(Number);
        return (
          coach === classForm.coach &&
          Math.abs(sessionMinute - (existingHour * 60 + existingMinute)) < 60
        );
      }) ||
      addedClasses.some((item) => {
        if (item.date !== classForm.date || item.coach !== classForm.coach)
          return false;
        const [existingHour, existingMinute] = item.time.split(":").map(Number);
        return (
          Math.abs(sessionMinute - (existingHour * 60 + existingMinute)) < 60
        );
      });
    if (hasCoachConflict) {
      notify("Coach sudah memiliki kelas di waktu berdekatan.");
      return;
    }
    const colors = {
      Zumba: "gold",
      "Yoga Flow": "blue",
      Boxing: "purple",
      Aerofitness: "green",
    };
    setAddedClasses((current) => [
      ...current,
      { ...classForm, color: colors[classForm.name] },
    ]);
    setFilter("all");
    setClassModalOpen(false);
    notify(`${classForm.name} ditambahkan ke jadwal demo.`);
  };

  return (
    <>
      <PageHead
        title="Jadwal kelas"
        action={
          <button
            ref={addTriggerRef}
            className="ui-button ui-button--secondary"
            onClick={openClassDialog}
          >
            <Icon name="icon-plus" />
            Tambah kelas
          </button>
        }
      />
      <div className="schedule-toolbar panel">
        <div className="week-control">
          <button
            onClick={() => setWeekOffset(weekOffset - 1)}
            aria-label="Minggu sebelumnya"
          >
            <Icon name="icon-chevron-left" />
          </button>
          <strong>{weekLabel}</strong>
          <button
            onClick={() => setWeekOffset(weekOffset + 1)}
            aria-label="Minggu berikutnya"
          >
            <Icon name="icon-chevron-right" />
          </button>
          <button
            className="ui-button ui-button--secondary"
            onClick={() => setWeekOffset(0)}
          >
            Hari ini
          </button>
        </div>
        <div className="schedule-now" aria-label="Waktu sekarang di WIB">
          <span className="schedule-now-icon">
            <Icon name="icon-clock" size="sm" />
          </span>
          <span>
            <small>WAKTU SEKARANG · WIB</small>
            <strong>
              {new Intl.DateTimeFormat("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Asia/Jakarta",
              }).format(now)}
              {" · "}
              {getJakartaTime(now)}
            </strong>
          </span>
        </div>
        <label className="sr-only" htmlFor="class-filter">
          Filter kelas
        </label>
        <select
          id="class-filter"
          className="ui-select"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">Semua kelas</option>
          <option>Zumba</option>
          <option>Yoga Flow</option>
          <option>Boxing</option>
          <option>Aerofitness</option>
        </select>
      </div>
      <div className="panel schedule-panel">
        <div className="calendar">
          <div className="calendar-cell calendar-head">WAKTU</div>
          {days.map((day, index) => (
            <div
              className={`calendar-cell calendar-head${index === todayIndex ? " today" : " calendar-day--quiet"}`}
              key={day.toISOString()}
              aria-current={index === todayIndex ? "date" : undefined}
            >
              <span>
                {formatDate(day, { weekday: "short" })
                  .replace(".", "")
                  .toUpperCase()}
              </span>
              <strong>{formatDate(day, { day: "numeric" })}</strong>
            </div>
          ))}
          {scheduleClasses.map(([time, entries], rowIndex) => (
            <React.Fragment key={`${time}-${rowIndex}`}>
              <div
                className={`calendar-cell calendar-time${time === getJakartaTime(now).replace(":", ".") ? " calendar-time--now" : ""}`}
              >
                {time}
              </div>
              {entries.map((entry, dayIndex) => (
                <div
                  className={`calendar-cell${dayIndex === todayIndex ? " calendar-day--today" : " calendar-day--quiet"}`}
                  key={`${time}-${dayIndex}`}
                >
                  {entry && (
                    <div className={`calendar-event ${entry.color}`}>
                      <strong>{entry.name}</strong>
                      <small>
                        {entry.coach} · {entry.seats}
                      </small>
                    </div>
                  )}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
        <div className="schedule-agenda" aria-label="Agenda kelas mingguan">
          {days.map((day, dayIndex) => {
            const classes = scheduleClasses.flatMap(([time, entries]) => {
              const entry = entries[dayIndex];
              return entry ? [{ time, ...entry }] : [];
            });
            if (!classes.length) return null;
            return (
              <section
                className={`agenda-day${dayIndex === todayIndex ? " today" : " agenda-day--quiet"}`}
                key={day.toISOString()}
              >
                <h3>
                  {formatDate(day, { weekday: "long" })},{" "}
                  {formatDate(day, { day: "numeric", month: "long" })}
                  {dayIndex === todayIndex && <span>Hari ini</span>}
                </h3>
                {classes.map((item) => (
                  <div
                    className="agenda-item"
                    key={`${item.time}-${item.name}`}
                  >
                    <time>{item.time}</time>
                    <span>
                      <strong>{item.name}</strong>
                      <small>
                        {item.coach} · {item.seats}
                      </small>
                    </span>
                  </div>
                ))}
              </section>
            );
          })}
          {agendaIsEmpty && (
            <p className="empty show">Tidak ada kelas pada filter ini.</p>
          )}
        </div>
      </div>
      {classModalOpen && (
        <dialog
          ref={dialogRef}
          className="class-dialog"
          aria-labelledby="class-modal-title"
          onCancel={(event) => {
            event.preventDefault();
            setClassModalOpen(false);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setClassModalOpen(false);
          }}
        >
          <form onSubmit={submitClass}>
            <div className="modal-head">
              <div>
                <h2 id="class-modal-title">Tambah kelas</h2>
                <p>Jadwalkan sesi baru di cabang Veteran.</p>
              </div>
              <button
                type="button"
                className="quiet"
                aria-label="Tutup"
                onClick={() => setClassModalOpen(false)}
              >
                <Icon name="icon-close" />
              </button>
            </div>
            <div className="class-time-context">
              <span className="class-time-mark">
                <Icon name="icon-clock" size="sm" />
              </span>
              <span>
                <small>WAKTU SEKARANG · WIB</small>
                <strong>
                  {new Intl.DateTimeFormat("id-ID", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "Asia/Jakarta",
                  }).format(now)}
                  {" · "}
                  {getJakartaTime(now)}
                </strong>
              </span>
            </div>
            <div className="form-grid class-form-grid">
              <label>
                Nama kelas
                <select
                  value={classForm.name}
                  onChange={(event) =>
                    updateClassForm("name", event.target.value)
                  }
                >
                  <option>Zumba</option>
                  <option>Yoga Flow</option>
                  <option>Boxing</option>
                  <option>Aerofitness</option>
                </select>
              </label>
              <label>
                Coach
                <select
                  required
                  value={classForm.coach}
                  onChange={(event) =>
                    updateClassForm("coach", event.target.value)
                  }
                >
                  <option value="" disabled>
                    Pilih coach
                  </option>
                  <option>Maya</option>
                  <option>Aditya</option>
                  <option>Rina</option>
                </select>
              </label>
              <label>
                Tanggal
                <input
                  required
                  type="date"
                  value={classForm.date}
                  onChange={(event) =>
                    updateClassForm("date", event.target.value)
                  }
                />
              </label>
              <label>
                Waktu mulai
                <input
                  required
                  type="time"
                  value={classForm.time}
                  onChange={(event) =>
                    updateClassForm("time", event.target.value)
                  }
                />
              </label>
              <label>
                Kapasitas peserta
                <input
                  required
                  min="1"
                  max="60"
                  type="number"
                  value={classForm.capacity}
                  onChange={(event) =>
                    updateClassForm("capacity", event.target.value)
                  }
                />
              </label>
            </div>
            <p className="class-form-note">
              Kelas baru tersimpan selama sesi demo. Pilih tanggal dalam minggu
              yang ditampilkan.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="ui-button ui-button--secondary"
                onClick={() => setClassModalOpen(false)}
              >
                Batal
              </button>
              <button className="ui-button ui-button--primary">
                <Icon name="icon-plus" />
                Tambahkan kelas
              </button>
            </div>
          </form>
        </dialog>
      )}
    </>
  );
}

export function ReportsView({
  month,
  setMonth,
  notify,
  branchId,
  branchName,
  user,
}) {
  if (!can(user, "reports")) return null;
  const period = reportPeriods[month];
  const branchReport =
    branchId === "veteran"
      ? null
      : branches.find((item) => item.id === branchId);
  const branchRevenue = branchReport ? getBranchRevenue(branchId, month) : null;
  const branchRevenueChange = branchReport
    ? getBranchMonthChange(branchId, month)
    : undefined;
  const [membership, classes, products] = period.categories;
  const [visits, newMembers, renewals, held] = period.operations;
  const [, previousMembers, previousVisits, transactions] = period.previous;
  const percentage = (current, previous) =>
    `${Math.abs(((current - previous) / previous) * 100)
      .toFixed(1)
      .replace(".", ",")}%`;

  if (!can(user, "revenue") && branchId !== "veteran") return null;

  const reportHeader = (
    <PageHead
      title="Laporan"
      action={
        <div className="head-actions">
          <label className="sr-only" htmlFor="report-month">
            Periode laporan
          </label>
          <select
            id="report-month"
            className="ui-select"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
          >
            <option value="2026-12">Desember 2026</option>
            <option value="2026-11">November 2026</option>
          </select>
          <button
            className="ui-button ui-button--secondary"
            onClick={() => notify("Ekspor belum tersedia.")}
          >
            <Icon name="icon-download" />
            Ekspor
          </button>
        </div>
      }
    />
  );

  if (branchReport) {
    return (
      <>
        {reportHeader}
        <article className="panel branch-report">
          <div className="panel-head">
            <h2>{branchName}</h2>
          </div>
          <div className="report-stats">
            <ReportStat
              label="Member aktif"
              value={branchReport.activeMembers.toLocaleString("id-ID")}
            />
            <ReportStat
              label={`Pendapatan ${month === "2026-12" ? "Desember" : "November"}`}
              value={`Rp ${branchRevenue.toFixed(1).replace(".", ",")} jt`}
              change={branchRevenueChange}
            />
          </div>
          <p className="branch-data-note">
            Rincian operasional dan kategori belum tersedia untuk cabang ini.
          </p>
        </article>
      </>
    );
  }
  return (
    <>
      {reportHeader}
      <div className="report-stats">
        <ReportStat
          label="Pendapatan seluruh cabang"
          value={`Rp ${period.total.toFixed(1).replace(".", ",")} jt`}
          change={period.change}
        />
        <ReportStat
          label="Member baru"
          value={newMembers.toLocaleString("id-ID")}
          change={`${percentage(newMembers, previousMembers)} vs bulan lalu`}
        />
        <ReportStat
          label="Total kunjungan"
          value={visits.toLocaleString("id-ID")}
          change={`${percentage(visits, previousVisits)} vs bulan lalu`}
        />
        <ReportStat
          label="Rata-rata transaksi"
          value={`Rp ${Math.round((period.total * 1000000) / transactions / 1000)} rb`}
          change={`${transactions} transaksi`}
        />
      </div>
      <div className="report-grid">
        <article className="panel">
          <div className="panel-head">
            <h2>Pendapatan per kategori</h2>
          </div>
          <div className="bars">
            {[
              ["Membership", membership],
              ["Kelas", classes],
              ["Produk", products],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <i>
                  <b
                    style={{
                      width: `${Math.round((value / period.total) * 100)}%`,
                    }}
                  />
                </i>
                <strong>Rp {value.toFixed(1).replace(".", ",")} jt</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="panel">
          <div className="panel-head">
            <h2>Performa cabang</h2>
          </div>
          <div className="branch-stats">
            {[
              ["01", "Veteran", "1.284", period.branches[0]],
              ["02", "Gajah Mada", "946", period.branches[1]],
              ["03", "Setiabudi", "712", period.branches[2]],
            ].map(([rank, name, count, revenue]) => (
              <div key={name}>
                <span className="rank">{rank}</span>
                <span>
                  <b>{name}</b>
                  <small>{count} member aktif</small>
                </span>
                <strong>Rp {revenue.toFixed(1).replace(".", ",")} jt</strong>
              </div>
            ))}
          </div>
        </article>
      </div>
      <article className="panel">
        <div className="panel-head">
          <h2>Ringkasan operasional</h2>
        </div>
        <div className="ops-summary">
          <div>
            <span>Check-in</span>
            <strong>{visits.toLocaleString("id-ID")} kunjungan</strong>
          </div>
          <div>
            <span>Member baru</span>
            <strong>{newMembers} member</strong>
          </div>
          <div>
            <span>Membership diperpanjang</span>
            <strong>{renewals} member</strong>
          </div>
          <div>
            <span>Kelas terlaksana</span>
            <strong>{held} sesi</strong>
          </div>
        </div>
      </article>
    </>
  );
}
function ReportStat({ label, value, change }) {
  return (
    <article>
      <span>{label}</span>
      <strong>{value}</strong>
      <small className="up">{change}</small>
    </article>
  );
}

export function SettingsView({ notify, user }) {
  const showUsers = can(user, "users");
  const showBranchSettings = can(user, "branches");
  return (
    <>
      <PageHead
        title={showBranchSettings ? "Pengaturan cabang" : "Preferensi sistem"}
      />
      <div className="settings-grid">
        {showBranchSettings && (
          <article className="panel setting-card">
            <h2>DM Fitness Veteran</h2>
            <div className="ops-summary">
              <div>
                <span>Alamat</span>
                <strong>Jl. Veteran No. 28, Jakarta</strong>
              </div>
              <div>
                <span>Jam operasional</span>
                <strong>06.00-22.00</strong>
              </div>
              <div>
                <span>Kapasitas member</span>
                <strong>1.500 member</strong>
              </div>
              <div>
                <span>Status cabang</span>
                <strong>
                  <span className="badge active">Aktif</span>
                </strong>
              </div>
            </div>
          </article>
        )}
        <article className="panel setting-card">
          <h2>Preferensi sistem</h2>
          <button
            className="setting-row"
            onClick={() => notify("Notifikasi operasional aktif.")}
          >
            Notifikasi operasional
            <span>
              Aktif
              <Icon name="icon-chevron-right" size="sm" />
            </span>
          </button>
          {showUsers && (
            <button
              className="setting-row"
              onClick={() => notify("Pengaturan pengguna belum tersedia.")}
            >
              Pengguna dan akses
              <span>
                Kelola
                <Icon name="icon-chevron-right" size="sm" />
              </span>
            </button>
          )}
          <button
            className="setting-row"
            onClick={() => notify("Integrasi pembayaran belum tersedia.")}
          >
            Integrasi pembayaran
            <span>
              Belum aktif
              <Icon name="icon-chevron-right" size="sm" />
            </span>
          </button>
        </article>
      </div>
    </>
  );
}
