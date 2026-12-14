import { NavLink, useLocation } from "react-router-dom";

const roleByPath = {
  "/daftar": "pasien",
  "/riwayat": "pasien",
  "/dokter": "dokter",
  "/officer": "officer",
};

const navMenu = {
  guest: {
    links: [
      { to: "/", label: "Beranda" },
      { to: "/login", label: "Login" },
      { to: "/register", label: "Register" },
    ],
  },
  pasien: {
    user: " Pasien (Pasien)",
    links: [
      { to: "/daftar", label: "Daftar Periksa" },
      { to: "/riwayat", label: "Riwayat" },
    ],
  },
  dokter: {
    user: " dr. Andi Wijaya (Dokter)",
    links: [{ to: "/dokter", label: "Panel Dokter" }],
  },
  officer: {
    user: " Petugas (Officer)",
    links: [{ to: "/officer", label: "Panel Petugas" }],
  },
};

function Navbar({ role }) {
  const { pathname } = useLocation();
  const currentRole = role || roleByPath[pathname] || "guest";
  const { user, links } = navMenu[currentRole] || navMenu.guest;

  return (
    <nav>
      <div className="brand">🏥 Klinik Sehat</div>
      <div className="nav-right">
        {user && <span className="user-info">{user}</span>}
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={user ? "btn btn-outline btn-sm" : undefined}
          >
            {item.label}
          </NavLink>
        ))}
        {user && (
          <NavLink to="/" className="btn btn-danger btn-sm">
            Logout
          </NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
