import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <main className="container">
        <div className="card card-narrow">
          <h2>🔐 Login</h2>
          <form>
            <div className="form-group">
              <label>Username</label>
              <input type="text" placeholder="Masukkan username" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Masukkan password" required />
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Login
            </button>
          </form>

          <div
            className="alert alert-info mt-16"
            style={{ fontSize: ".82rem" }}
          >
            <b>Akun demo:</b>
            <br />
            Petugas → username: <b>officer</b> / pass: <b>officer123</b>
            <br />
            Dokter → username: <b>dokter</b> / pass: <b>dokter123</b>
            <br />
            (Pasien silakan daftar akun baru)
          </div>

          <p className="text-center mt-16" style={{ fontSize: ".88rem" }}>
            <span className="muted">Belum punya akun?</span>{" "}
            <Link to="/register" className="link">
              Daftar
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}

export default Login;
