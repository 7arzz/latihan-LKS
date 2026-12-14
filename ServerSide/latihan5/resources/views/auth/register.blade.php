<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Daftar — PintarMenabung</title>
    <meta name="description" content="Halaman registrasi aplikasi PintarMenabung berbasis Laravel PHP." />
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
                <h1>Mulai dari<br />satu dompet.</h1>
                <p>
                    Buat akun, tambahkan dompet pertama, lalu catat transaksi. Tidak
                    perlu spreadsheet dan tidak perlu menghitung saldo manual.
                </p>
                <ul class="auth-points">
                    <li>
                        <span aria-hidden="true">✓</span>Registrasi cepat dengan email dan
                        password.
                    </li>
                    <li>
                        <span aria-hidden="true">✓</span>Pilihan mata uang IDR dan USD.
                    </li>
                    <li>
                        <span aria-hidden="true">✓</span>Riwayat transaksi tersimpan rapi.
                    </li>
                </ul>
            </div>

            <p class="auth-foot">PintarMenabung • Laravel PHP</p>
        </section>

        <section class="auth-panel" aria-labelledby="judul-daftar">
            <div class="auth-card">
                <h2 id="judul-daftar">Buat akun baru</h2>
                <p class="auth-sub">Isi data berikut untuk mulai menggunakan PintarMenabung.</p>

                @if ($errors->any())
                    <div class="alert alert-banner" role="alert">
                        {{ $errors->first() }}
                    </div>
                @endif

                <form action="{{ route('register.submit') }}" method="POST">
                    @csrf

                    <div class="field">
                        <label for="nama">Nama lengkap</label>
                        <input
                            id="nama"
                            name="name"
                            type="text"
                            autocomplete="name"
                            placeholder="Contoh: Rani Pratama"
                            maxlength="255"
                            value="{{ old('name') }}"
                            required
                        />
                    </div>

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

                    <div class="field-row">
                        <div class="field">
                            <label for="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autocomplete="new-password"
                                placeholder="Minimal 6 karakter"
                                minlength="6"
                                required
                            />
                        </div>
                        <div class="field">
                            <label for="konfirmasi">Konfirmasi password</label>
                            <input
                                id="konfirmasi"
                                name="password_confirmation"
                                type="password"
                                autocomplete="new-password"
                                placeholder="Ulangi password"
                                minlength="6"
                                required
                            />
                        </div>
                    </div>

                    <p class="field-hint hint-tight">
                        Gunakan minimal 6 karakter. Password tidak boleh sama dengan email.
                    </p>

                    <button class="btn btn--primary btn--block" type="submit">
                        Daftar
                    </button>
                </form>

                <p class="auth-switch">
                    Sudah punya akun? <a href="{{ route('login') }}">Masuk</a>
                </p>
            </div>
        </section>
    </main>
</body>
</html>
