export default function Dokter() {
  return (
    <>
      <main className="container">
        <div className="card">
          <div className="flex-between">
            <h2>🩺 Panel Dokter — dr. Andi Wijaya</h2>
            <span className="badge badge-done">2025-01-15</span>
          </div>
        </div>

        <div className="card">
          <h2>👥 Pasien Hari Ini</h2>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Pasien</th>
                <th>Poli</th>
                <th>Keluhan</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>001</b>
                </td>
                <td>Budi Santoso</td>
                <td>Poli Umum</td>
                <td>Demam</td>
                <td>
                  <span className="badge badge-wait">Menunggu</span>
                </td>
                <td>
                  <button className="btn btn-success btn-sm">Periksa</button>
                </td>
              </tr>
              <tr>
                <td>
                  <b>002</b>
                </td>
                <td>Siti Aminah</td>
                <td>Poli Umum</td>
                <td>Batuk pilek</td>
                <td>
                  <span className="badge badge-active">Diperiksa</span>
                </td>
                <td>
                  <button className="btn btn-success btn-sm">Lanjutkan</button>
                </td>
              </tr>
              <tr>
                <td>
                  <b>003</b>
                </td>
                <td>Agus Salim</td>
                <td>Poli Umum</td>
                <td>Sakit kepala</td>
                <td>
                  <span className="badge badge-done">Selesai</span>
                </td>
                <td>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ color: "#2b6cb0", borderColor: "#2b6cb0" }}
                  >
                    Lihat
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>📝 Form Pemeriksaan Pasien</h2>
          <form>
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="form-group">
                <label>Nama Pasien</label>
                <input type="text" value="Budi Santoso" readOnly />
              </div>
              <div className="form-group">
                <label>No. Antrian</label>
                <input type="text" value="001" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>Keluhan Pasien</label>
              <textarea
                value="Demam sejak 2 hari lalu, disertai pusing."
                readOnly
              />
            </div>
            <div className="form-group">
              <label>Diagnosa</label>
              <textarea placeholder="Masukkan diagnosa..."></textarea>
            </div>
            <div className="form-group">
              <label>Tindakan</label>
              <textarea placeholder="Tindakan yang dilakukan..."></textarea>
            </div>
            <div className="form-group">
              <label>Resep Obat</label>
              <textarea placeholder="Resep obat..."></textarea>
            </div>
            <button type="submit" className="btn btn-success btn-block">
              Simpan Pemeriksaan
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
