@extends('layouts.app', ['activePage' => 'wallet', 'firstWallet' => $firstWallet])

@php
    use App\Support\Format;
    $detailParams = ['wallet' => $wallet->id, 'month' => $month, 'year' => $year];
    $detailPath = route('wallets.show', $detailParams, false);
@endphp

@section('title', $wallet->name)

@section('topbar_left')
    <p class="mb-0">
        <a class="back-link mb-0" href="{{ route('overview') }}">← Overview</a>
    </p>
@endsection

@section('content')
    <header class="page-head">
        <div>
            <span class="badge badge--idr">{{ $wallet->currency_code }}</span>
            <h1 class="mt-2">{{ $wallet->name }}</h1>
            <p>
                Saldo saat ini:
                <strong class="balance-strong">
                    {{ Format::signedMoney($wallet->balance, $wallet->currency_code) }}
                </strong>
            </p>
        </div>
        <div class="page-actions">
            <a class="btn" href="{{ route('wallets.show', array_merge($detailParams, ['modal' => 'edit'])) }}">
                Edit
            </a>
            @if ($allWallets->count() < 2)
                <span class="btn btn--disabled" aria-disabled="true">Transfer</span>
            @else
                <a class="btn" href="{{ route('wallets.show', array_merge($detailParams, ['modal' => 'transfer'])) }}">
                    Transfer
                </a>
            @endif
            <a class="btn btn--danger" href="{{ route('wallets.show', array_merge($detailParams, ['modal' => 'delete'])) }}">
                Hapus
            </a>
        </div>
    </header>

    <section class="summary-grid" aria-label="Ringkasan dompet">
        <article class="summary">
            <span class="summary-label">Pemasukan bulan ini</span>
            <strong class="summary-value">{{ Format::money($monthIncome, $wallet->currency_code) }}</strong>
            <span class="summary-meta">{{ (int) $wallet->month_income_count }} transaksi</span>
        </article>
        <article class="summary summary--teal">
            <span class="summary-label">Pengeluaran bulan ini</span>
            <strong class="summary-value">{{ Format::money($monthExpense, $wallet->currency_code) }}</strong>
            <span class="summary-meta">{{ (int) $wallet->month_expense_count }} transaksi</span>
        </article>
        <article class="summary">
            <span class="summary-label">Selisih bulan ini</span>
            <strong class="summary-value">{{ Format::signedMoney($net, $wallet->currency_code) }}</strong>
            <span class="summary-meta">Arus kas bersih</span>
        </article>
    </section>

    <section class="card card--gap" aria-labelledby="judul-chart">
        <div class="card-head">
            <div>
                <h2 id="judul-chart">Pengeluaran per kategori</h2>
                <p>
                    {{ $months[$month] }} {{ $year }} • total {{ Format::money($monthExpense, $wallet->currency_code) }}
                </p>
            </div>
            <form class="filter-bar" action="{{ route('wallets.show', $wallet) }}" method="GET" aria-label="Filter periode">
                <div class="field">
                    <label for="bulan">Bulan</label>
                    <select id="bulan" name="month">
                        @foreach ($months as $num => $label)
                            <option value="{{ $num }}" @selected($month === $num)>{{ $label }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <label for="tahun">Tahun</label>
                    <select id="tahun" name="year">
                        @foreach ($years as $y)
                            <option value="{{ $y }}" @selected($year === (int) $y)>{{ $y }}</option>
                        @endforeach
                    </select>
                </div>
                <button class="btn btn--sm" type="submit">Terapkan</button>
            </form>
        </div>

        @if ($chart->isEmpty())
            <div class="empty-state">
                <strong>Belum ada pengeluaran</strong>
                Tidak ada transaksi pengeluaran pada periode {{ $months[$month] }} {{ $year }}.
            </div>
        @else
            <div class="chart" role="img" aria-label="Grafik pengeluaran {{ $months[$month] }} {{ $year }}">
                @foreach ($chart as $idx => $item)
                    <div
                        class="chart-bar"
                        title="{{ $item['name'] }}: {{ $item['percent'] }}% ({{ Format::money($item['total'], $wallet->currency_code) }})"
                    >
                        <b>{{ $item['percent'] }}%</b>
                        <span
                            style="--bar: {{ max($item['percent'], 4) }}%; background: {{ $barColors[$idx % count($barColors)] }};"
                        ></span>
                    </div>
                @endforeach
            </div>
            <div class="chart-labels">
                @foreach ($chart as $item)
                    <span>{{ $item['name'] }} ({{ $item['percent'] }}%)</span>
                @endforeach
            </div>
        @endif
    </section>

    <section class="card" id="transaksi" aria-labelledby="judul-riwayat">
        <div class="card-head">
            <div>
                <h2 id="judul-riwayat">Riwayat transaksi</h2>
                <p>Gunakan tombol Hapus untuk menghapus transaksi pada periode terpilih.</p>
            </div>
            <a class="btn btn--primary btn--sm" href="{{ route('wallets.show', array_merge($detailParams, ['modal' => 'tx'])) }}">
                Tambah transaksi
            </a>
        </div>

        @if ($transactions->isEmpty())
            <div class="empty-state">
                <strong>Belum ada transaksi</strong>
                Klik "Tambah transaksi" untuk mulai mencatat.
            </div>
        @else
            <div class="table-wrap">
                <table class="table table--stack">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Keterangan</th>
                            <th>Kategori</th>
                            <th>Jumlah</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($transactions as $tx)
                            @php
                                $isIn = $tx->category?->type === 'INCOME';
                            @endphp
                            <tr>
                                <td data-label="Tanggal">{{ $tx->date?->format('Y-m-d') }}</td>
                                <td data-label="Keterangan">{{ $tx->note ?: $tx->category?->name }}</td>
                                <td data-label="Kategori">
                                    <span class="badge {{ $isIn ? 'badge--in' : 'badge--out' }}">
                                        {{ $tx->category?->name }}
                                    </span>
                                </td>
                                <td class="num {{ $isIn ? 'money-in' : 'money-out' }}" data-label="Jumlah">
                                    {{ $isIn ? '+ ' : '− ' }}{{ Format::money($tx->amount, $wallet->currency_code) }}
                                </td>
                                <td data-label="Aksi">
                                    <form class="inline-form" action="{{ route('transactions.destroy', $tx) }}" method="POST">
                                        @csrf
                                        @method('DELETE')
                                        <input type="hidden" name="redirect_to" value="{{ $detailPath }}" />
                                        <button class="btn btn--danger btn--sm" type="submit">Hapus</button>
                                    </form>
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
        'closeUrl' => $detailPath,
        'modalWallets' => $allWallets,
        'fixedWallet' => $wallet,
        'categories' => $categories,
        'initialFromId' => $wallet->id,
        'month' => $month,
        'year' => $year,
    ])
@endsection
