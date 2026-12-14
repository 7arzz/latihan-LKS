function Daftar() {
  return (
    <>
      <main className="container">
        <div className="card">
          <h2>📋 Daftar Periksa</h2>
          <div className="alert alert-info">
            Anda sudah mendaftar hari ini. Nomor antrian: <b>001</b>
          </div>

          <form>
            <div className="form-group">
              <label>Pilih Poli</label>
              <select required>
                <option value="">-- Pilih Poli --</option>
                <option>Poli Umum</option>
                <option>Poli Gigi</option>
                <option>Poli Anak</option>
              </select>
            </div>
            <div className="form-group">
              <label>Pilih Dokter</label>
              <select required>
                <option value="">-- Pilih Dokter --</option>
                <option>dr. Andi Wijaya — Poli Umum</option>
                <option>drg. Sari Dewi — Poli Gigi</option>
                <option>dr. Rina Kartika — Poli Anak</option>
              </select>
            </div>
            <div className="form-group">
              <label>Keluhan / Catatan (opsional)</label>
              <textarea placeholder="Jelaskan keluhan singkat..."></textarea>
            </div>
            <button type="submit" className="btn btn-success btn-block">
              Daftar Sekarang
            </button>
          </form>
        </div>

        <div className="card">
          <h2>🕐 Antrian Hari Ini</h2>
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

export default Daftar;
