import { useState, useEffect, useCallback } from "react";
import { api, CURRENT_MONTH, formatMoney, MONTHS } from "../api";
import AppShell from "../components/AppShell";
import {
  AddTransactionModal,
  AddWalletModal,
  TransferModal,
} from "../components/Modals";

function formatTotals(wallets, field) {
  if (wallets.length === 0) return formatMoney(0, "IDR");
  const totals = {};
  for (const w of wallets) {
    totals[w.currency_code] = (totals[w.currency_code] || 0) + (w[field] || 0);
  }
  return Object.entries(totals)
    .map(([code, sum]) => formatMoney(sum, code))
    .join(" + ");
}

export default function OverviewPage({
  token,
  user,
  meta,
  onOpenWallet,
  onLogout,
}) {
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [modal, setModal] = useState(null); // "wallet" | "tx" | { type: "transfer", fromId }

  const loadData = useCallback(async () => {
    const [w, t] = await Promise.all([
      api("/wallets", { token }),
      api("/transactions?limit=5", { token }),
    ]);
    setWallets(w);
    setTransactions(t);
  }, [token]);

  useEffect(() => {
    let ignore = false;
    Promise.all([
      api("/wallets", { token }),
      api("/transactions?limit=5", { token }),
    ]).then(([w, t]) => {
      if (!ignore) {
        setWallets(w);
        setTransactions(t);
      }
    });
    return () => {
      ignore = true;
    };
  }, [token]);

  const monthName = MONTHS[CURRENT_MONTH - 1];
  const currencyCount = new Set(wallets.map((w) => w.currency_code)).size;

  async function handleAddWallet(payload) {
    await api("/wallets", { method: "POST", body: payload, token });
    setModal(null);
    loadData();
  }

  async function handleAddTx(payload) {
    await api("/transactions", { method: "POST", body: payload, token });
    setModal(null);
    loadData();
  }

  async function handleTransfer(payload) {
    await api("/wallets/transfer", { method: "POST", body: payload, token });
    setModal(null);
    loadData();
  }

  return (
    <AppShell
      user={user}
      activePage="overview"
      onNavigateOverview={() => {}}
      onNavigateWallet={() => wallets[0] && onOpenWallet(wallets[0].id)}
      onLogout={onLogout}
    >
      <header className="page-head">
        <div>
          <h1>Overview</h1>
          <p>Ringkasan seluruh dompet dan aktivitas terbaru.</p>
        </div>
        <div className="page-actions">
          <button
            className="btn"
            type="button"
            onClick={() => setModal("wallet")}
          >
            Tambah dompet
          </button>
          <button
            className="btn btn--primary"
            type="button"
            disabled={wallets.length === 0}
            onClick={() => setModal("tx")}
          >
            Tambah transaksi
          </button>
        </div>
      </header>

      <section className="summary-grid" aria-label="Ringkasan saldo">
        <article className="summary">
          <span className="summary-label">Total saldo</span>
          <strong className="summary-value">
            {formatTotals(wallets, "balance")}
          </strong>
          <span className="summary-meta">
            {wallets.length} dompet • {currencyCount} mata uang
          </span>
        </article>
        <article className="summary">
          <span className="summary-label">Pemasukan {monthName}</span>
          <strong className="summary-value">
            {formatTotals(wallets, "month_income")}
          </strong>
          <span className="summary-meta">Bulan berjalan</span>
        </article>
        <article className="summary summary--teal">
          <span className="summary-label">Pengeluaran {monthName}</span>
          <strong className="summary-value">
            {formatTotals(wallets, "month_expense")}
          </strong>
          <span className="summary-meta">Bulan berjalan</span>
        </article>
      </section>

      <section aria-labelledby="judul-dompet">
        <div className="card-head">
          <div>
            <h2 id="judul-dompet">Dompet saya</h2>
            <p>Klik dompet untuk melihat rincian transaksi.</p>
          </div>
          {wallets[0] && (
            <button
              className="btn btn--ghost btn--sm"
              type="button"
              onClick={() => onOpenWallet(wallets[0].id)}
            >
              Lihat detail
            </button>
          )}
        </div>

        {wallets.length === 0 ? (
          <div className="empty-state">
            <strong>Belum ada dompet</strong>
            Klik tombol "Tambah dompet" untuk membuat dompet pertama Anda.
          </div>
        ) : (
          <div className="wallet-grid">
            {wallets.map((w) => (
              <article className="wallet-card" key={w.id}>
                <span className="wallet-currency">{w.currency_code}</span>
                <h3>
                  <a
                    href={`#wallet-${w.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenWallet(w.id);
                    }}
                  >
                    {w.name}
                  </a>
                </h3>
                <span className="wallet-balance">
                  {formatMoney(w.balance, w.currency_code)}
                </span>
                <p className="muted mb-0">
                  {w.month_tx_count} transaksi bulan ini
                </p>
                <div className="wallet-actions">
                  <button
                    className="btn btn--sm"
                    type="button"
                    onClick={() => onOpenWallet(w.id)}
                  >
                    Detail
                  </button>
                  <button
                    className="btn btn--sm"
                    type="button"
                    disabled={wallets.length < 2}
                    onClick={() => setModal({ type: "transfer", fromId: w.id })}
                  >
                    Transfer
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section
        className="card section-gap"
        id="transaksi"
        aria-labelledby="judul-transaksi"
      >
        <div className="card-head">
          <div>
            <h2 id="judul-transaksi">Transaksi terbaru</h2>
            <p>Lima transaksi terakhir dari semua dompet.</p>
          </div>
          {wallets[0] && (
            <button
              className="btn btn--ghost btn--sm"
              type="button"
              onClick={() => onOpenWallet(wallets[0].id)}
            >
              Buka detail
            </button>
          )}
        </div>

        {transactions.length === 0 ? (
          <div className="empty-state">
            <strong>Belum ada transaksi</strong>
            Transaksi yang Anda catat akan muncul di sini.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table table--compact table--stack">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Keterangan</th>
                  <th>Dompet</th>
                  <th>Kategori</th>
                  <th>Jumlah</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => {
                  const isIn = tx.category?.type === "INCOME";
                  const code = tx.wallet?.currency_code || "IDR";
                  return (
                    <tr key={tx.id}>
                      <td data-label="Tanggal">{tx.date}</td>
                      <td data-label="Keterangan">
                        {tx.note || tx.category?.name}
                      </td>
                      <td data-label="Dompet">{tx.wallet?.name}</td>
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
                        {formatMoney(tx.amount, code)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modal === "wallet" && (
        <AddWalletModal
          currencies={meta.currencies}
          onClose={() => setModal(null)}
          onSubmit={handleAddWallet}
        />
      )}
      {modal === "tx" && (
        <AddTransactionModal
          wallets={wallets}
          categories={meta.categories}
          onClose={() => setModal(null)}
          onSubmit={handleAddTx}
        />
      )}
      {modal?.type === "transfer" && (
        <TransferModal
          wallets={wallets}
          initialFromId={modal.fromId}
          onClose={() => setModal(null)}
          onSubmit={handleTransfer}
        />
      )}
    </AppShell>
  );
}
