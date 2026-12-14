@php
    use App\Support\Format;
    $authUser = auth()->user();
    $initials = Format::initials($authUser?->name);
    $firstName = Format::firstName($authUser?->name);
@endphp
<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>@yield('title', 'PintarMenabung') — PintarMenabung</title>
    <link rel="stylesheet" href="{{ asset('css/styles.css') }}" />
</head>
<body>
    <a class="skip-link" href="#konten">Lewati ke konten utama</a>

    <div class="app-shell">
        <aside class="sidebar" aria-label="Navigasi aplikasi">
            <a class="brand" href="{{ route('overview') }}" aria-label="PintarMenabung">
                <span class="brand-mark" aria-hidden="true">P</span>
                <span>PintarMenabung</span>
            </a>

            <nav class="sidebar-nav" aria-label="Menu utama">
                <a
                    href="{{ route('overview') }}"
                    @if (($activePage ?? '') === 'overview') aria-current="page" @endif
                >
                    <span class="nav-icon" aria-hidden="true">▦</span>
                    Overview
                </a>
                <a
                    href="{{ isset($firstWallet) && $firstWallet ? route('wallets.show', $firstWallet) : route('overview', ['modal' => 'wallet']) }}"
                    @if (($activePage ?? '') === 'wallet') aria-current="page" @endif
                >
                    <span class="nav-icon" aria-hidden="true">◫</span>
                    Dompet
                </a>
                <a href="#transaksi">
                    <span class="nav-icon" aria-hidden="true">↕</span>
                    Transaksi
                </a>
                <span class="nav-disabled">
                    <span class="nav-icon" aria-hidden="true">◔</span>
                    Laporan
                </span>
            </nav>

            <div class="sidebar-user">
                <span class="avatar" aria-hidden="true">{{ $initials }}</span>
                <div>
                    <strong>{{ $authUser?->name }}</strong>
                    <small>{{ $authUser?->email }}</small>
                </div>
            </div>
        </aside>

        <main class="main" id="konten">
            <div class="topbar">
                @hasSection('topbar_left')
                    @yield('topbar_left')
                @else
                    <p class="topbar-title">Ruang kerja</p>
                @endif

                <div class="topbar-actions">
                    <span class="user-chip">
                        <span class="avatar" aria-hidden="true">{{ $initials }}</span>
                        {{ $firstName }}
                    </span>
                    <form class="inline-form" method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button class="btn btn--ghost btn--sm" type="submit">Keluar</button>
                    </form>
                </div>
            </div>

            @if (session('status'))
                <div class="alert alert--success alert-banner" role="status">
                    {{ session('status') }}
                </div>
            @endif

            @yield('content')
        </main>
    </div>

    @yield('modals')
</body>
</html>
