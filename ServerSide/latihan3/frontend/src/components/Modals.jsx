import { useState } from "react";
import { formatMoney, TODAY } from "../api";

function Modal({ title, subtitle, onClose, children }) {
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <button className="icon-button" type="button" aria-label="Tutup" onClick={onClose}>
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function AddWalletModal({ currencies, onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [currencyCode, setCurrencyCode] = useState(currencies[0]?.code || "IDR");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await onSubmit({ name, currency_code: currencyCode });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Modal title="Tambah dompet" subtitle="Buat wadah baru untuk mencatat transaksi." onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="alert" style={{ marginBottom: 14 }}>{error}</div>}
        <div className="field">
          <label htmlFor="nama-dompet">Nama dompet</label>
          <input
            id="nama-dompet"
            type="text"
            placeholder="Contoh: Dompet Utama"
            maxLength={255}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="mata-uang">Mata uang</label>
          <select id="mata-uang" value={currencyCode} onChange={(e) => setCurrencyCode(e.target.value)} required>
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.name} ({c.symbol})
              </option>
            ))}
          </select>
        </div>
        <div className="modal-actions">
          <button className="btn" type="button" onClick={onClose}>Batal</button>
          <button className="btn btn--primary" type="submit">Simpan dompet</button>
        </div>
      </form>
    </Modal>
  );
}

export function AddTransactionModal({ wallets, categories, fixedWallet, onClose, onSubmit }) {
  const selectableCategories = categories.filter(
    (c) => c.name !== "Transfer Keluar" && c.name !== "Transfer Masuk"
  );
  const [walletId, setWalletId] = useState(fixedWallet?.id || wallets[0]?.id || "");
  const [categoryId, setCategoryId] = useState(selectableCategories[0]?.id || "");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(TODAY);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await onSubmit({
        wallet_id: Number(fixedWallet?.id || walletId),
        category_id: Number(categoryId),
        amount: Number(amount),
        date,
        note,
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Modal
      title="Tambah transaksi"
      subtitle={fixedWallet ? `Catat transaksi pada ${fixedWallet.name}.` : "Catat pemasukan atau pengeluaran pada dompet."}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>
        {error && <div className="alert" style={{ marginBottom: 14 }}>{error}</div>}
        {!fixedWallet && (
          <div className="field">
            <label htmlFor="dompet-transaksi">Dompet</label>
            <select id="dompet-transaksi" value={walletId} onChange={(e) => setWalletId(e.target.value)} required>
              {wallets.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} — {w.currency_code}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="field">
          <label htmlFor="kategori">Kategori</label>
          <select id="kategori" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
            {selectableCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.type === "INCOME" ? "Pemasukan" : "Pengeluaran"})
              </option>
            ))}
          </select>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="jumlah">Jumlah</label>
            <input
              id="jumlah"
              type="number"
              min="1"
              step="1"
              placeholder="50000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="tanggal">Tanggal</label>
            <input id="tanggal" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="catatan">Catatan <span className="muted">(opsional)</span></label>
          <textarea
            id="catatan"
            maxLength={255}
            placeholder="Tambahkan keterangan singkat"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <div className="modal-actions">
          <button className="btn" type="button" onClick={onClose}>Batal</button>
          <button className="btn btn--primary" type="submit">Simpan transaksi</button>
        </div>
      </form>
    </Modal>
  );
}

export function TransferModal({ wallets, initialFromId, onClose, onSubmit }) {
  const defaultFrom = initialFromId || wallets[0]?.id || "";
  const defaultTo = wallets.find((w) => w.id !== Number(defaultFrom))?.id || defaultFrom;

  const [fromId, setFromId] = useState(defaultFrom);
  const [toId, setToId] = useState(defaultTo);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await onSubmit({
        from_wallet_id: Number(fromId),
        to_wallet_id: Number(toId),
        amount: Number(amount),
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Modal title="Transfer antar-dompet" subtitle="Dua transaksi akan dibuat: keluar dan masuk." onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="alert" style={{ marginBottom: 14 }}>{error}</div>}
        <div className="field">
          <label htmlFor="dari">Dari dompet</label>
          <select id="dari" value={fromId} onChange={(e) => setFromId(e.target.value)} required>
            {wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} — {formatMoney(w.balance, w.currency_code)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="ke">Ke dompet</label>
          <select id="ke" value={toId} onChange={(e) => setToId(e.target.value)} required>
            {wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} — {formatMoney(w.balance, w.currency_code)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="nominal">Nominal</label>
          <input
            id="nominal"
            type="number"
            min="1"
            step="1"
            placeholder="250000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="modal-actions">
          <button className="btn" type="button" onClick={onClose}>Batal</button>
          <button className="btn btn--primary" type="submit">Transfer</button>
        </div>
      </form>
    </Modal>
  );
}

export function EditWalletModal({ wallet, onClose, onSubmit }) {
  const [name, setName] = useState(wallet.name);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await onSubmit(name);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <Modal
      title="Edit dompet"
      subtitle="Kosongkan nama untuk menghapus dompet beserta transaksinya."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>
        {error && <div className="alert" style={{ marginBottom: 14 }}>{error}</div>}
        <div className="field">
          <label htmlFor="edit-nama">Nama dompet</label>
          <input
            id="edit-nama"
            type="text"
            maxLength={255}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="modal-actions">
          <button className="btn" type="button" onClick={onClose}>Batal</button>
          <button className="btn btn--primary" type="submit">Simpan perubahan</button>
        </div>
      </form>
    </Modal>
  );
}
