# Template HTML/CSS — PintarMenabung

Template statis untuk Bagian 2 (Wallet Currency). Dibuat tanpa framework, tanpa build step, dan tanpa dependensi eksternal. Tujuannya agar peserta dapat menyelesaikan desain di HTML/CSS, lalu memindahkan markup dan kelas yang sama ke komponen React tanpa mendesain ulang.

## Isi folder

| Berkas | Padanan React yang disarankan |
|---|---|
| `login.html` | `pages/LoginPage.jsx` + `components/AuthLayout.jsx` |
| `register.html` | `pages/RegisterPage.jsx` + `components/AuthLayout.jsx` |
| `overview.html` | `pages/OverviewPage.jsx`, `components/WalletCard.jsx`, `components/SummaryCard.jsx`, `components/TransactionTable.jsx` |
| `wallet.html` | `pages/WalletDetailPage.jsx`, `components/ExpenseChart.jsx`, `components/TransferModal.jsx` |
| `css/styles.css` | `styles/global.css` atau CSS Modules |

Modal sudah ditulis lengkap di `overview.html` dan `wallet.html`, tetapi diberi atribut `hidden`. Hapus `hidden` untuk melihat tampilannya. Di React, ganti dengan conditional render (`{isOpen && <Modal />}`).

## Cara melihat

1. Buka `login.html`, `register.html`, `overview.html`, atau `wallet.html` langsung di browser.
2. Tidak perlu server, npm, atau koneksi internet.
3. Untuk memeriksa responsif, kecilkan lebar jendela sampai 360 px.

## Cara memindahkan ke React

1. Salin `css/styles.css` ke proyek Vite, misalnya `src/styles/global.css`, lalu impor di `main.jsx`.
2. Pecah HTML menjadi komponen berdasarkan komentar dan tabel di atas. Pertahankan nama kelas agar CSS tidak perlu ditulis ulang.
3. Ganti data contoh dengan data dari API. Jangan mengubah kelas untuk kebutuhan satu halaman saja; tambahkan kelas baru bila perlu.
4. Ganti tombol statis menjadi `onClick`, dan modal `hidden` menjadi state React.
5. Chart pada template hanya CSS. Di React, ganti isi `.chart` dengan Chart.js atau Recharts, tetapi pertahankan tinggi, jarak, dan palet warna.

## Token desain

- Warna utama: `--navy-900`, `--accent`, `--teal`.
- Permukaan: `--surface`, `--surface-2`, `--bg`.
- Garis: `--border`, `--border-strong`.
- Radius: `--radius-sm`, `--radius`, `--radius-lg`.
- Tipografi: `--font`, ukuran dasar 15 px.
- Breakpoint: 980 px (sidebar menjadi atas) dan 680 px (tabel menjadi kartu).

## Catatan penting

- Ini template visual, bukan aplikasi fungsional. Form, tombol, dan tautan belum terhubung ke API.
- Jangan menambahkan Bootstrap, Tailwind, atau library CSS lain. Aturan lomba meminta HTML/CSS/JS dasar untuk Bagian 1 dan React untuk Bagian 2.
- Semua ikon/ilustrasi dibuat dengan CSS, teks, atau SVG inline agar tidak bergantung pada aset eksternal.
- Template ini hanya acuan desain. Peserta tetap harus membangun komponen, state, validasi, dan integrasi API sendiri.
