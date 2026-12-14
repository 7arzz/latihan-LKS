export default function Officer() {
  return (
    <>
      <main className="container">
        <div className="card">
          <div className="flex-between">
            <h2>🗂️ Panel Petugas</h2>
            <span className="badge badge-done">2025-01-15</span>
          </div>
        </div>

        <div className="card">
          <h2>➕ Tambah Poli</h2>
          <form
            className="grid"
            style={{ gridTemplateColumns: "1fr 1fr auto", alignItems: "end" }}
          >
            <div className="form-group" style={{ margin: 0 }}>
              <label>Nama Poli</label>
              <input type="text" placeholder="cth: Poli Anak" required />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label>Deskripsi</label>
              <input type="text" placeholder="Deskripsi singkat" />
            </div>
            <button type="submit" className="btn btn-primary">
              Tambah
            </button>
          </form>

          <div className="mt-16">
            <div className="list-row">
              <span>
                <b>Poli Umum</b> —{" "}
                <span className="muted">
                  Pemeriksaan umum dan konsultasi dasar.
                </span>
              </span>
              <button className="btn btn-danger btn-sm">Hapus</button>
            </div>
            <div className="list-row">
              <span>
                <b>Poli Gigi</b> —{" "}
                <span className="muted">Perawatan gigi dan mulut.</span>
              </span>
              <button className="btn btn-danger btn-sm">Hapus</button>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>➕ Tambah Dokter</h2>
          <form>
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="form-group">
                <label>Nama Dokter</label>
                <input type="text" placeholder="cth: dr. Budi" required />
              </div>
              <div className="form-group">
                <label>Poli</label>
                <select required>
                  <option value="">-- Pilih Poli --</option>
                  <option>Poli Umum</option>
                  <option>Poli Gigi</option>
                  <option>Poli Anak</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Jadwal (opsional)</label>
              <input
                type="text"
                placeholder="cth: Senin - Jumat, 08:00 - 14:00"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Tambah Dokter
            </button>
          </form>

          <div className="mt-16">
            <div className="list-row">
              <span>
                <b>dr. Andi Wijaya</b> —{" "}
                <span className="muted">
                  Poli Umum · Senin - Jumat, 08:00 - 14:00
                </span>
              </span>
              <button className="btn btn-danger btn-sm">Hapus</button>
            </div>
            <div className="list-row">
              <span>
                <b>drg. Sari Dewi</b> —{" "}
                <span className="muted">
                  Poli Gigi · Senin - Sabtu, 09:00 - 15:00
                </span>
              </span>
              <button className="btn btn-danger btn-sm">Hapus</button>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>📊 Jumlah Pasien per Poli Hari Ini</h2>
          <div className="grid">
            <div className="stat-box">
              <div className="num">8</div>
              <div className="lbl">Poli Umum</div>
            </div>
            <div className="stat-box">
              <div className="num">5</div>
              <div className="lbl">Poli Gigi</div>
            </div>
            <div className="stat-box">
              <div className="num">3</div>
              <div className="lbl">Poli Anak</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>📋 Antrian Hari Ini</h2>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Pasien</th>
                <th>Poli</th>
                <th>Dokter</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>001</b>
                </td>
                <td>Budi Santoso</td>
                <td>Poli Umum</td>
                <td>dr. Andi Wijaya</td>
                <td>
                  <span className="badge badge-wait">Menunggu</span>
                </td>
              </tr>
              <tr>
                <td>
                  <b>002</b>
                </td>
                <td>Siti Aminah</td>
                <td>Poli Gigi</td>
                <td>drg. Sari Dewi</td>
                <td>
                  <span className="badge badge-active">Diperiksa</span>
                </td>
              </tr>
              <tr>
                <td>
                  <b>003</b>
                </td>
                <td>Agus Salim</td>
                <td>Poli Umum</td>
                <td>dr. Andi Wijaya</td>
                <td>
                  <span className="badge badge-done">Selesai</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
