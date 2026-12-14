import { getInitials } from "../api";

export default function AppShell({
  user,
  activePage,
  onNavigateOverview,
  onNavigateWallet,
  onLogout,
  topbarLeft,
  children,
}) {
  const initials = getInitials(user?.name);
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke konten utama
      </a>

      <div className="app-shell">
        <aside className="sidebar" aria-label="Navigasi aplikasi">
          <a
            className="brand"
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigateOverview();
            }}
          >
            <span className="brand-mark" aria-hidden="true">P</span>
            <span>PintarMenabung</span>
          </a>

          <nav className="sidebar-nav" aria-label="Menu utama">
            <a
              href="#overview"
              aria-current={activePage === "overview" ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigateOverview();
              }}
            >
              <span className="nav-icon" aria-hidden="true">▦</span>
              Overview
            </a>
            <a
              href="#dompet"
              aria-current={activePage === "wallet" ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigateWallet();
              }}
            >
              <span className="nav-icon" aria-hidden="true">◫</span>
              Dompet
            </a>
            <a href="#transaksi">
              <span className="nav-icon" aria-hidden="true">↕</span>
              Transaksi
            </a>
            <span className="nav-disabled">
              <span className="nav-icon" aria-hidden="true">◔</span>
              Laporan
            </span>
          </nav>

          <div className="sidebar-user">
            <span className="avatar" aria-hidden="true">{initials}</span>
            <div>
              <strong>{user?.name}</strong>
              <small>{user?.email}</small>
            </div>
          </div>
        </aside>

        <main className="main" id="konten">
          <div className="topbar">
            {topbarLeft || <p className="topbar-title">Ruang kerja</p>}
            <div className="topbar-actions">
              <span className="user-chip">
                <span className="avatar" aria-hidden="true">{initials}</span>
                {firstName}
              </span>
              <button className="btn btn--ghost btn--sm" type="button" onClick={onLogout}>
                Keluar
              </button>
            </div>
          </div>

          {children}
        </main>
      </div>
    </>
  );
}
