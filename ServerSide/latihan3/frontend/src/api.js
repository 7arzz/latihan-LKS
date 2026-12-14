// Alamat dasar backend Laravel. Semua request diawali URL ini.
const URL = "http://127.0.0.1:8000/api";

// Ambil token login dari browser (kalau belum login, nilainya kosong)
function getToken() {
  return localStorage.getItem("token") || sessionStorage.getItem("token") || "";
}

/**
 * Fungsi utama untuk memanggil API (cukup 1 fungsi untuk semua route).
 *
 * @param path    route tujuan (contoh: "/wallets", "/transactions")
 * @param method  "GET" | "POST" | "PUT" | "DELETE" (default: "GET")
 * @param body    data object yang dikirim (untuk POST / PUT)
 */
export async function api(path, method = "GET", body) {
  const token = getToken();

  // Kirim request ke backend (URL + path)
  const res = await fetch(URL + path, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    // Ubah object jadi teks JSON kalau ada body yang dikirim
    body: body ? JSON.stringify(body) : undefined,
  });

  // Baca balasan JSON dari server
  const data = await res.json().catch(() => ({}));

  // Kalau status gagal (401, 403, 404, 422, 500), lempar error
  if (!res.ok) {
    const firstError = data.errors ? Object.values(data.errors)[0]?.[0] : null;
    throw new Error(firstError || data.message || "Terjadi kesalahan");
  }

  return data;
}

// Shortcut biar pemanggilan lebih singkat
api.get = (path) => api(path);
api.post = (path, body) => api(path, "POST", body);
api.put = (path, body) => api(path, "PUT", body);
api.del = (path) => api(path, "DELETE");

// ===============================================================
// Helper tampilan (dipakai oleh komponen UI)
// ===============================================================

export function formatMoney(amount, code = "IDR") {
  const abs = Math.abs(Number(amount || 0));
  if (code === "USD") {
    return `$ ${abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `Rp ${abs.toLocaleString("id-ID")}`;
}

export function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("") || "U"
  );
}

export const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const NOW = new Date();
export const TODAY = NOW.toISOString().slice(0, 10);
export const CURRENT_MONTH = NOW.getMonth() + 1;
export const CURRENT_YEAR = NOW.getFullYear();
