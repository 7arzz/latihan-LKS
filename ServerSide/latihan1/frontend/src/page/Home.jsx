import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <main className="container">
        <div className="card text-center">
          <h2>🏥 Selamat Datang di Klinik Sehat</h2>
          <p className="muted mt-16">
            Melayani dengan sepenuh hati. Silakan daftar akun untuk melakukan
            pendaftaran pemeriksaan.
          </p>
          <div
            className="mt-18"
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/register" className="btn btn-primary">
              Daftar Akun Pasien
            </Link>
            <Link to="/login" className="btn btn-success">
              Login
            </Link>
          </div>
        </div>

        <div className="card">
          <h2>🩺 Poli Klinik</h2>
          <div className="grid">
            <div className="poli-card">
              <h4>Poli Umum</h4>
              <p>Pemeriksaan umum dan konsultasi dasar.</p>
            </div>
            <div className="poli-card">
              <h4>Poli Gigi</h4>
              <p>Perawatan gigi dan mulut.</p>
            </div>
            <div className="poli-card">
              <h4>Poli Anak</h4>
              <p>Pelayanan kesehatan anak.</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>👨‍⚕️ Dokter Tersedia</h2>
          <div className="grid">
            <div className="poli-card green">
              <h4>dr. Andi Wijaya</h4>
              <p>Poli Umum</p>
              <p className="small">📅 Senin - Jumat, 08:00 - 14:00</p>
            </div>
            <div className="poli-card green">
              <h4>drg. Sari Dewi</h4>
              <p>Poli Gigi</p>
              <p className="small">📅 Senin - Sabtu, 09:00 - 15:00</p>
            </div>
            <div className="poli-card green">
              <h4>dr. Rina Kartika</h4>
              <p>Poli Anak</p>
              <p className="small">📅 Senin - Jumat, 10:00 - 16:00</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>📊 Statistik Hari Ini</h2>
          <div className="grid">
            <div className="stat-box">
              <div className="num">12</div>
              <div className="lbl">Total Registrasi</div>
            </div>
            <div className="stat-box">
              <div className="num">3</div>
              <div className="lbl">Poli Aktif</div>
            </div>
            <div className="stat-box">
              <div className="num">5</div>
              <div className="lbl">Dokter</div>
            </div>
          </div>
        </div>

        <div
          className="card"
          style={{ background: "#ebf8ff", border: "1px dashed #3182ce" }}
        >
          <h3>ℹ️ Cara Mendaftar Periksa</h3>
          <ol
            style={{
              marginLeft: "20px",
              color: "#4a5568",
              lineHeight: "1.9",
              fontSize: "0.9rem",
            }}
          >
            <li>Buat akun pasien terlebih dahulu</li>
            <li>Login dan pilih menu "Daftar Periksa"</li>
            <li>Pilih poli dan dokter yang diinginkan</li>
            <li>Dapatkan nomor antrian untuk hari itu</li>
            <li>Lihat riwayat registrasi kapan saja</li>
          </ol>
        </div>
      </main>
    </>
  );
}

export default Home;
