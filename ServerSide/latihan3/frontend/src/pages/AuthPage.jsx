import { useState } from "react";
import { api } from "../api";

export default function AuthPage({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const body = isRegister
        ? { full_name: name, email, password, password_confirmation: confirmation }
        : { email, password };

      const data = await api(endpoint, { method: "POST", body });
      onAuthSuccess(data.token, data.user, remember);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function switchMode() {
    setIsRegister(!isRegister);
    setError("");
  }

  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke formulir
      </a>

      <main className="auth-page" id="konten">
        <section className="auth-brand" aria-label="Tentang PintarMenabung">
          <a className="brand" href="#auth" onClick={(e) => e.preventDefault()}>
            <span className="brand-mark" aria-hidden="true">
              P
            </span>
            <span>PintarMenabung</span>
          </a>

          <div className="auth-copy">
            {isRegister ? (
              <>
                <h1>
                  Mulai dari
                  <br />
                  satu dompet.
                </h1>
                <p>
                  Buat akun, tambahkan dompet pertama, lalu catat transaksi.
                  Tidak perlu spreadsheet dan tidak perlu menghitung saldo
                  manual.
                </p>
                <ul className="auth-points">
                  <li>
                    <span aria-hidden="true">✓</span>Registrasi cepat dengan
                    email dan password.
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span>Pilihan mata uang IDR dan
                    USD.
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span>Riwayat transaksi tersimpan
                    rapi.
                  </li>
                </ul>
              </>
            ) : (
              <>
                <h1>
                  Uang rapi.
                  <br />
                  Keputusan lebih tenang.
                </h1>
                <p>
                  Catat pemasukan dan pengeluaran dari semua dompet dalam satu
                  tempat. Saldo selalu dihitung dari transaksi, bukan
                  dikira-kira.
                </p>
                <ul className="auth-points">
                  <li>
                    <span aria-hidden="true">1</span>Kelola beberapa dompet
                    dengan mata uang berbeda.
                  </li>
                  <li>
                    <span aria-hidden="true">2</span>Lihat ke mana uang pergi
                    lewat laporan per kategori.
                  </li>
                  <li>
                    <span aria-hidden="true">3</span>Data hanya dapat diakses
                    oleh pemilik akun.
                  </li>
                </ul>
              </>
            )}
          </div>

          <p className="auth-foot">PintarMenabung • React + Laravel API</p>
        </section>

        <section className="auth-panel" aria-labelledby="judul-auth">
          <div className="auth-card">
            <h2 id="judul-auth">
              {isRegister ? "Buat akun baru" : "Masuk ke akun"}
            </h2>
            <p className="auth-sub">
              {isRegister
                ? "Isi data berikut untuk mulai menggunakan PintarMenabung."
                : "Gunakan email dan password yang sudah terdaftar."}
            </p>

            {error && (
              <div className="alert" style={{ marginBottom: 16 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {isRegister && (
                <div className="field">
                  <label htmlFor="full_name">Nama lengkap</label>
                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Contoh: Rani Pratama"
                    maxLength={255}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nama@contoh.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {isRegister ? (
                <>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="password">Password</label>
                      <input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Minimal 6 karakter"
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="konfirmasi">Konfirmasi password</label>
                      <input
                        id="konfirmasi"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Ulangi password"
                        minLength={6}
                        value={confirmation}
                        onChange={(e) => setConfirmation(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <p className="field-hint hint-tight">
                    Gunakan minimal 6 karakter. Password tidak boleh sama dengan
                    email.
                  </p>
                </>
              ) : (
                <>
                  <div className="field">
                    <label htmlFor="password">Password</label>
                    <input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      placeholder="Minimal 6 karakter"
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="checkbox-row">
                    <input
                      id="ingat"
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <label htmlFor="ingat">Ingat perangkat ini</label>
                  </div>
                </>
              )}

              <button
                className="btn btn--primary btn--block"
                type="submit"
                disabled={loading}
              >
                {loading ? "Memproses..." : isRegister ? "Daftar" : "Masuk"}
              </button>
            </form>

            <p className="auth-switch">
              {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
              <a
                href="#switch"
                onClick={(e) => {
                  e.preventDefault();
                  switchMode();
                }}
              >
                {isRegister ? "Masuk" : "Daftar sekarang"}
              </a>
            </p>
            {!isRegister && (
              <p className="field-hint form-note">
                Demo akun: <code>rani@contoh.id</code> / <code>123456</code>
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
