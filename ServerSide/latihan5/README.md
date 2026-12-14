# Latihan 5 — PintarMenabung (Pure PHP & Laravel)

Aplikasi **PintarMenabung** dibangun sepenuhnya menggunakan **PHP & Laravel (Blade + Session Auth)** tanpa folder frontend terpisah, tanpa React, dan tanpa Node/Vite.

## Fitur Utama

- **Autentikasi Session Laravel**: Registrasi, Login ("Ingat perangkat ini"), dan Logout.
- **Overview**: Ringkasan total saldo, pemasukan, dan pengeluaran per mata uang (`IDR` & `USD`), daftar kartu dompet, serta 5 transaksi terbaru.
- **Manajemen Dompet**: Tambah dompet (`IDR`/`USD`), ubah nama dompet (kosongkan nama untuk menghapus), hapus dompet dengan konfirmasi modal server-side, dan transfer saldo antar-dompet.
- **Transaksi & Laporan Kategori**: Tambah/hapus transaksi pemasukan & pengeluaran, filter periode bulan/tahun, serta grafik CSS pengeluaran per kategori.

## Cara Menjalankan

```powershell
cd latihan5
php artisan migrate --seed
php artisan serve
```

Buka `http://127.0.0.1:8000` di browser.

### Akun Demo

- **Email**: `rani@contoh.id`
- **Password**: `123456`
