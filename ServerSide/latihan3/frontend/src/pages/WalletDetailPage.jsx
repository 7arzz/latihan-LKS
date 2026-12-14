import { useState, useEffect, useCallback } from "react";
import { api, CURRENT_MONTH, CURRENT_YEAR, formatMoney, MONTHS } from "../api";
import AppShell from "../components/AppShell";
import {
  AddTransactionModal,
  EditWalletModal,
  TransferModal,
} from "../components/Modals";

const BAR_COLORS = [
  "linear-gradient(180deg,#fb923c,#f97316)",
  "linear-gradient(180deg,#5eead4,#0f766e)",
  "linear-gradient(180deg,#93c5fd,#2563eb)",
  "linear-gradient(180deg,#c4b5fd,#7c3aed)",
  "linear-gradient(180deg,#fda4af,#e11d48)",
];

export default function WalletDetailPage({
  token,
  user,
  meta,
  walletId,
  onBack,
  onLogout,
}) {
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [year, setYear] = useState(CURRENT_YEAR);
  const [filterMonth, setFilterMonth] = useState(CURRENT_MONTH);
  const [filterYear, setFilterYear] = useState(CURRENT_YEAR);

  const [wallet, setWallet] = useState(null);
  const [allWallets, setAllWallets] = useState([]);
  const [modal, setModal] = useState(null); // "tx" | "transfer" | "edit"

  const loadWallet = useCallback(async () => {
    const [detail, list] = await Promise.all([
      api(`/wallets/${walletId}?month=${month}&year=${year}`, { token }),
      api("/wallets", { token }),
    ]);
    setWallet(detail);
    setAllWallets(list);
  }, [token, walletId, month, year]);

  useEffect(() => {
    let ignore = false;
    Promise.all([
      api(`/wallets/${walletId}?month=${month}&year=${year}`, { token }),
      api("/wallets", { token }),
    ]).then(([detail, list]) => {
      if (!ignore) {
        setWallet(detail);
        setAllWallets(list);
      }
    });
    return () => {
      ignore = true;
    };
  }, [token, walletId, month, year]);

  if (!wallet) {
    return (
      <AppShell
        user={user}
        activePage="wallet"
        onNavigateOverview={onBack}
        onNavigateWallet={() => {}}
        onLogout={onLogout}
      >
        <p className="muted">Memuat detail dompet...</p>
      </AppShell>
    );
  }

  const net = wallet.month_income - wallet.month_expense;
  const chart = wallet.expense_by_category || [];
  const years = [CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2];

  async function handleFilter(e) {
    e.preventDefault();
    setMonth(Number(filterMonth));
    setYear(Number(filterYear));
  }

  async function handleDeleteTx(id) {
    await api(`/transactions/${id}`, { method: "DELETE", token });
    loadWallet();
  }

  async function handleAddTx(payload) {
    await api("/transactions", { method: "POST", body: payload, token });
    setModal(null);
    loadWallet();
  }

  async function handleTransfer(payload) {
    await api("/wallets/transfer", { method: "POST", body: payload, token });
    setModal(null);
    loadWallet();
  }

  async function handleEditWallet(name) {
    const res = await api(`/wallets/${wallet.id}`, {
      method: "PUT",
      body: { name },
      token,
    });
    setModal(null);
    if (res.deleted) {
      onBack();
    } else {
      loadWallet();
    }
  }

  async function handleDeleteWallet() {
    if (
      !window.confirm(
        `Hapus dompet "${wallet.name}" beserta semua transaksinya?`,
      )
    )
      return;
    await api(`/wallets/${wallet.id}`, { method: "DELETE", token });
    onBack();
  }

  return (
    <AppShell
      user={user}
      activePage="wallet"
      onNavigateOverview={onBack}
      onNavigateWallet={() => {}}
      onLogout={onLogout}
      topbarLeft={
        <p className="mb-0">
          <a
            className="back-link mb-0"
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            ← Overview
          </a>
        </p>
      }
    >
      <header className="page-head">
        <div>
          <span className="badge badge--idr">{wallet.currency_code}</span>
          <h1 className="mt-2">{wallet.name}</h1>
          <p>
            Saldo saat ini:{" "}
            <strong className="balance-strong">
              {wallet.balance < 0 ? "− " : ""}
              {formatMoney(wallet.balance, wallet.currency_code)}
            </strong>
          </p>
        </div>
        <div className="page-actions">
          <button
            className="btn"
            type="button"
            onClick={() => setModal("edit")}
          >
            Edit
          </button>
          <button
            className="btn"
            type="button"
            disabled={allWallets.length < 2}
            onClick={() => setModal("transfer")}
          >
            Transfer
          </button>
          <button
            className="btn btn--danger"
            type="button"
            onClick={handleDeleteWallet}
          >
            Hapus
          </button>
        </div>
      </header>

      <section className="summary-grid" aria-label="Ringkasan dompet">
        <article className="summary">
          <span className="summary-label">Pemasukan bulan ini</span>
          <strong className="summary-value">
            {formatMoney(wallet.month_income, wallet.currency_code)}
          </strong>
          <span className="summary-meta">
            {wallet.month_income_count} transaksi
          </span>
        </article>
        <article className="summary summary--teal">
          <span className="summary-label">Pengeluaran bulan ini</span>
          <strong className="summary-value">
            {formatMoney(wallet.month_expense, wallet.currency_code)}
          </strong>
          <span className="summary-meta">
            {wallet.month_expense_count} transaksi
          </span>
        </article>
        <article className="summary">
          <span className="summary-label">Selisih bulan ini</span>
          <strong className="summary-value">
            {net < 0 ? "− " : ""}
            {formatMoney(net, wallet.currency_code)}
          </strong>
          <span className="summary-meta">Arus kas bersih</span>
        </article>
      </section>

      <section className="card card--gap" aria-labelledby="judul-chart">
        <div className="card-head">
          <div>
            <h2 id="judul-chart">Pengeluaran per kategori</h2>
            <p>
              {MONTHS[month - 1]} {year} • total{" "}
              {formatMoney(wallet.month_expense, wallet.currency_code)}
            </p>
          </div>
          <form
            className="filter-bar"
            onSubmit={handleFilter}
            aria-label="Filter periode"
          >
            <div className="field">
              <label htmlFor="bulan">Bulan</label>
              <select
                id="bulan"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
              >
                {MONTHS.map((label, idx) => (
                  <option key={label} value={idx + 1}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="tahun">Tahun</label>
              <select
                id="tahun"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <button className="btn btn--sm" type="submit">
              Terapkan
            </button>
          </form>
        </div>

        {chart.length === 0 ? (
          <div className="empty-state">
            <strong>Belum ada pengeluaran</strong>
            Tidak ada transaksi pengeluaran pada periode {
              MONTHS[month - 1]
            }{" "}
            {year}.
          </div>
        ) : (
          <>
            <div className="chart">
              {chart.map((item, idx) => (
                <div
                  className="chart-bar"
                  key={item.name}
                  title={`${item.name}: ${item.percent}% (${formatMoney(item.total, wallet.currency_code)})`}
                >
                  <b>{item.percent}%</b>
                  <span
                    style={{
                      "--bar": `${Math.max(item.percent, 4)}%`,
                      background: BAR_COLORS[idx % BAR_COLORS.length],
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="chart-labels">
              {chart.map((item) => (
                <span key={item.name}>
                  {item.name} ({item.percent}%)
                </span>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="card" id="transaksi" aria-labelledby="judul-riwayat">
        <div className="card-head">
          <div>
            <h2 id="judul-riwayat">Riwayat transaksi</h2>
            <p>
              Klik dua kali baris atau tombol Hapus untuk menghapus transaksi.
            </p>
          </div>
          <button
            className="btn btn--primary btn--sm"
            type="button"
            onClick={() => setModal("tx")}
          >
            Tambah transaksi
          </button>
        </div>

        {wallet.transactions.length === 0 ? (
          <div className="empty-state">
            <strong>Belum ada transaksi</strong>
            Klik "Tambah transaksi" untuk mulai mencatat.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table table--stack">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Keterangan</th>
                  <th>Kategori</th>
                  <th>Jumlah</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {wallet.transactions.map((tx) => {
                  const isIn = tx.category?.type === "INCOME";
                  return (
                    <tr key={tx.id} onDoubleClick={() => handleDeleteTx(tx.id)}>
                      <td data-label="Tanggal">{tx.date}</td>
                      <td data-label="Keterangan">
                        {tx.note || tx.category?.name}
                      </td>
                      <td data-label="Kategori">
                        <span
                          className={`badge ${isIn ? "badge--in" : "badge--out"}`}
                        >
                          {tx.category?.name}
                        </span>
                      </td>
                      <td
                        className={`num ${isIn ? "money-in" : "money-out"}`}
                        data-label="Jumlah"
                      >
                        {isIn ? "+ " : "− "}
                        {formatMoney(tx.amount, wallet.currency_code)}
                      </td>
                      <td data-label="Aksi">
                        <button
                          className="btn btn--danger btn--sm"
                          type="button"
                          onClick={() => handleDeleteTx(tx.id)}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modal === "tx" && (
        <AddTransactionModal
          wallets={allWallets}
          categories={meta.categories}
          fixedWallet={wallet}
          onClose={() => setModal(null)}
          onSubmit={handleAddTx}
        />
      )}
      {modal === "transfer" && (
        <TransferModal
          wallets={allWallets}
          initialFromId={wallet.id}
          onClose={() => setModal(null)}
          onSubmit={handleTransfer}
        />
      )}
      {modal === "edit" && (
        <EditWalletModal
          wallet={wallet}
          onClose={() => setModal(null)}
          onSubmit={handleEditWallet}
        />
      )}
    </AppShell>
  );
}
