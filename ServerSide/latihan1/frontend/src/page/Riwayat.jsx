import { useState } from "react";

export default function Riwayat() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <main className="container">
        <div className="card">
          <h2>📜 Riwayat Registrasi</h2>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>No</th>
                <th>Poli</th>
                <th>Dokter</th>
                <th>Status</th>
                <th>Hasil</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2025-01-15</td>
                <td>
                  <b>001</b>
                </td>
                <td>Poli Umum</td>
                <td>dr. Andi Wijaya</td>
                <td>
                  <span className="badge badge-done">Selesai</span>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setShowModal(true)}
                  >
                    Lihat
                  </button>
                </td>
              </tr>
              <tr>
                <td>2025-01-10</td>
                <td>
                  <b>005</b>
                </td>
                <td>Poli Gigi</td>
                <td>drg. Sari Dewi</td>
                <td>
                  <span className="badge badge-done">Selesai</span>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setShowModal(true)}
                  >
                    Lihat
                  </button>
                </td>
              </tr>
              <tr>
                <td>2025-01-08</td>
                <td>
                  <b>003</b>
                </td>
                <td>Poli Umum</td>
                <td>dr. Andi Wijaya</td>
                <td>
                  <span className="badge badge-wait">Menunggu</span>
                </td>
                <td>
                  <span className="muted">-</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={`modal-overlay ${showModal ? "active" : ""}`}>
          <div className="modal">
            <h2>🩺 Hasil Pemeriksaan</h2>
            <div className="form-group">
              <label>Tanggal</label>
              <div>2025-01-15</div>
            </div>
            <div className="form-group">
              <label>Dokter</label>
              <div>dr. Andi Wijaya</div>
            </div>
            <div className="form-group">
              <label>Diagnosa</label>
              <div>Demam ringan, disarankan istirahat.</div>
            </div>
            <div className="form-group">
              <label>Tindakan</label>
              <div>Pemeriksaan suhu dan tensi.</div>
            </div>
            <div className="form-group">
              <label>Resep Obat</label>
              <div>Paracetamol 500mg 3x sehari.</div>
            </div>
            <div className="close-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowModal(false)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
