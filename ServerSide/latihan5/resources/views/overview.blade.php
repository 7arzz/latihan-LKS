@extends('layouts.app', ['activePage' => 'overview', 'firstWallet' => $firstWallet])

@php
    use App\Support\Format;
    $overviewPath = route('overview', [], false);
@endphp

@section('title', 'Overview')

@section('content')
    <header class="page-head">
        <div>
            <h1>Overview</h1>
            <p>Ringkasan seluruh dompet dan aktivitas terbaru.</p>
        </div>
        <div class="page-actions">
            <a class="btn" href="{{ route('overview', ['modal' => 'wallet']) }}">
                Tambah dompet
            </a>
            @if ($wallets->isEmpty())
                <span class="btn btn--primary btn--disabled" aria-disabled="true">
                    Tambah transaksi
                </span>
            @else
                <a class="btn btn--primary" href="{{ route('overview', ['modal' => 'tx']) }}">
                    Tambah transaksi
                </a>
            @endif
        </div>
    </header>

    <section class="summary-grid" aria-label="Ringkasan saldo">
        <article class="summary">
            <span class="summary-label">Total saldo</span>
            <strong class="summary-value">{{ Format::totals($wallets, 'balance') }}</strong>
            <span class="summary-meta">{{ $wallets->count() }} dompet • {{ $currencyCount }} mata uang</span>
        </article>
        <article class="summary">
            <span class="summary-label">Pemasukan {{ $monthName }}</span>
            <strong class="summary-value">{{ Format::totals($wallets, 'month_income') }}</strong>
            <span class="summary-meta">Bulan berjalan</span>
        </article>
        <article class="summary summary--teal">
            <span class="summary-label">Pengeluaran {{ $monthName }}</span>
            <strong class="summary-value">{{ Format::totals($wallets, 'month_expense') }}</strong>
            <span class="summary-meta">Bulan berjalan</span>
        </article>
    </section>

    <section aria-labelledby="judul-dompet">
        <div class="card-head">
            <div>
                <h2 id="judul-dompet">Dompet saya</h2>
                <p>Klik dompet untuk melihat rincian transaksi.</p>
            </div>
            @if ($firstWallet)
                <a class="btn btn--ghost btn--sm" href="{{ route('wallets.show', $firstWallet) }}">
                    Lihat detail
                </a>
            @endif
        </div>

        @if ($wallets->isEmpty())
            <div class="empty-state">
                <strong>Belum ada dompet</strong>
                Klik tombol "Tambah dompet" untuk membuat dompet pertama Anda.
            </div>
        @else
            <div class="wallet-grid">
                @foreach ($wallets as $w)
                    <article class="wallet-card">
                        <span class="wallet-currency">{{ $w->currency_code }}</span>
                        <h3>
                            <a href="{{ route('wallets.show', $w) }}">{{ $w->name }}</a>
                        </h3>
                        <span class="wallet-balance">
                            {{ Format::signedMoney($w->balance, $w->currency_code) }}
                        </span>
                        <p class="muted mb-0">{{ (int) $w->month_tx_count }} transaksi bulan ini</p>
                        <div class="wallet-actions">
                            <a class="btn btn--sm" href="{{ route('wallets.show', $w) }}">Detail</a>
                            @if ($wallets->count() < 2)
                                <span class="btn btn--sm btn--disabled" aria-disabled="true">Transfer</span>
                            @else
                                <a class="btn btn--sm" href="{{ route('overview', ['modal' => 'transfer', 'from' => $w->id]) }}">
                                    Transfer
                                </a>
                            @endif
                        </div>
                    </article>
                @endforeach
            </div>
        @endif
    </section>

    <section class="card section-gap" id="transaksi" aria-labelledby="judul-transaksi">
        <div class="card-head">
            <div>
                <h2 id="judul-transaksi">Transaksi terbaru</h2>
                <p>Lima transaksi terakhir dari semua dompet.</p>
            </div>
            @if ($firstWallet)
                <a class="btn btn--ghost btn--sm" href="{{ route('wallets.show', $firstWallet) }}">
                    Buka detail
                </a>
            @endif
        </div>

        @if ($transactions->isEmpty())
            <div class="empty-state">
                <strong>Belum ada transaksi</strong>
                Transaksi yang Anda catat akan muncul di sini.
            </div>
        @else
            <div class="table-wrap">
                <table class="table table--compact table--stack">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Keterangan</th>
                            <th>Dompet</th>
                            <th>Kategori</th>
                            <th>Jumlah</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($transactions as $tx)
                            @php
                                $isIn = $tx->category?->type === 'INCOME';
                                $code = $tx->wallet?->currency_code ?? 'IDR';
                            @endphp
                            <tr>
                                <td data-label="Tanggal">{{ $tx->date?->format('Y-m-d') }}</td>
                                <td data-label="Keterangan">{{ $tx->note ?: $tx->category?->name }}</td>
                                <td data-label="Dompet">{{ $tx->wallet?->name }}</td>
                                <td data-label="Kategori">
                                    <span class="badge {{ $isIn ? 'badge--in' : 'badge--out' }}">
                                        {{ $tx->category?->name }}
                                    </span>
                                </td>
                                <td class="num {{ $isIn ? 'money-in' : 'money-out' }}" data-label="Jumlah">
                                    {{ $isIn ? '+ ' : '− ' }}{{ Format::money($tx->amount, $code) }}
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endif
    </section>
@endsection

@section('modals')
    @include('partials.modals', [
        'modal' => $modal,
        'closeUrl' => $overviewPath,
        'currencies' => $currencies,
        'modalWallets' => $wallets,
        'categories' => $categories,
        'initialFromId' => $transferFromId,
    ])
@endsection
