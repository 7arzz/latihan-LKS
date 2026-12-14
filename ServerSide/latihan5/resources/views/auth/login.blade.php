<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Masuk — PintarMenabung</title>
    <meta name="description" content="Halaman login aplikasi PintarMenabung berbasis Laravel PHP." />
    <link rel="stylesheet" href="{{ asset('css/styles.css') }}" />
</head>
<body>
    <a class="skip-link" href="#konten">Lewati ke formulir</a>

    <main class="auth-page" id="konten">
        <section class="auth-brand" aria-label="Tentang PintarMenabung">
            <a class="brand" href="{{ route('login') }}" aria-label="PintarMenabung, kembali ke halaman masuk">
                <span class="brand-mark" aria-hidden="true">P</span>
                <span>PintarMenabung</span>
            </a>

            <div class="auth-copy">
                <h1>Uang rapi.<br />Keputusan lebih tenang.</h1>
                <p>
                    Catat pemasukan dan pengeluaran dari semua dompet dalam satu tempat.
                    Saldo selalu dihitung dari transaksi, bukan dikira-kira.
                </p>
                <ul class="auth-points">
                    <li>
                        <span aria-hidden="true">1</span>Kelola beberapa dompet dengan
                        mata uang berbeda.
                    </li>
                    <li>
                        <span aria-hidden="true">2</span>Lihat ke mana uang pergi lewat
                        laporan per kategori.
                    </li>
                    <li>
                        <span aria-hidden="true">3</span>Data hanya dapat diakses oleh
                        pemilik akun.
                    </li>
                </ul>
            </div>

            <p class="auth-foot">PintarMenabung • Laravel PHP</p>
        </section>

        <section class="auth-panel" aria-labelledby="judul-masuk">
            <div class="auth-card">
                <h2 id="judul-masuk">Masuk ke akun</h2>
                <p class="auth-sub">Gunakan email dan password yang sudah terdaftar.</p>

                @if ($errors->any())
                    <div class="alert alert-banner" role="alert">
                        {{ $errors->first() }}
                    </div>
                @endif

                <form action="{{ route('login.submit') }}" method="POST">
                    @csrf

                    <div class="field">
                        <label for="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autocomplete="email"
                            placeholder="nama@contoh.id"
                            value="{{ old('email') }}"
                            required
                        />
                    </div>

                    <div class="field">
                        <label for="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autocomplete="current-password"
                            placeholder="Minimal 6 karakter"
                            minlength="6"
                            required
                        />
                    </div>

                    <div class="checkbox-row">
                        <input id="ingat" name="remember" type="checkbox" value="1" @checked(old('remember', true)) />
                        <label for="ingat">Ingat perangkat ini</label>
                    </div>

                    <button class="btn btn--primary btn--block" type="submit">
                        Masuk
                    </button>
                </form>

                <p class="auth-switch">
                    Belum punya akun? <a href="{{ route('register') }}">Daftar sekarang</a>
                </p>
                <p class="field-hint form-note">
                    Demo akun: <code>rani@contoh.id</code> / <code>123456</code>
                </p>
            </div>
        </section>
    </main>
</body>
</html>
