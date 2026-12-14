import { useState, useEffect } from "react";
import { api } from "./api";
import AuthPage from "./pages/AuthPage";
import OverviewPage from "./pages/OverviewPage";
import WalletDetailPage from "./pages/WalletDetailPage";

export default function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("token") || sessionStorage.getItem("token") || ""
  );
  const [user, setUser] = useState(null);
  const [meta, setMeta] = useState({ currencies: [], categories: [] });
  const [walletId, setWalletId] = useState(null);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      api("/auth/me", { token }),
      api("/meta", { token }),
    ])
      .then(([me, m]) => {
        setUser(me);
        setMeta(m);
      })
      .catch(() => {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        setToken("");
        setUser(null);
      });
  }, [token]);

  function handleAuthSuccess(newToken, newUser, remember) {
    if (remember) {
      localStorage.setItem("token", newToken);
    } else {
      sessionStorage.setItem("token", newToken);
    }
    setUser(newUser);
    setToken(newToken);
    setWalletId(null);
  }

  async function handleLogout() {
    await api("/auth/logout", { method: "POST", token }).catch(() => {});
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    setToken("");
    setUser(null);
    setWalletId(null);
  }

  if (!token || !user) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  if (walletId) {
    return (
      <WalletDetailPage
        token={token}
        user={user}
        meta={meta}
        walletId={walletId}
        onBack={() => setWalletId(null)}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <OverviewPage
      token={token}
      user={user}
      meta={meta}
      onOpenWallet={(id) => setWalletId(id)}
      onLogout={handleLogout}
    />
  );
}
