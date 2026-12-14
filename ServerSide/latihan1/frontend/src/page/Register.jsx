import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../services/auth";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const result = await register(name, email, password);

      alert(result.message);

      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);

      if (error.errors) {
        alert(Object.values(error.errors).flat().join("\n"));
      } else {
        alert(error.message || "Registrasi gagal");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <main className="container">
        <div className="card card-narrow">
          <h2>📝 Daftar Akun Pasien</h2>

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Masukkan email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Minimal 8 karakter"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? "Memproses..." : "Daftar Akun"}
            </button>
          </form>

          <p className="text-center mt-16" style={{ fontSize: ".88rem" }}>
            <span className="muted">Sudah punya akun?</span>{" "}
            <Link to="/login" className="link">
              Login
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}

export default Register;
