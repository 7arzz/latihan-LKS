@php
    use App\Support\Format;
    $today = now()->toDateString();
@endphp

@if (($modal ?? null) === 'wallet' && isset($currencies))
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-dompet-judul">
        <div class="modal-card">
            <div class="modal-head">
                <div>
                    <h2 id="modal-dompet-judul">Tambah dompet</h2>
                    <p>Buat wadah baru untuk mencatat transaksi.</p>
                </div>
                <a class="icon-button" href="{{ $closeUrl }}" aria-label="Tutup">×</a>
            </div>

            <form action="{{ route('wallets.store') }}" method="POST">
                @csrf

                @if ($errors->any())
                    <div class="alert alert-banner">{{ $errors->first() }}</div>
                @endif

                <div class="field">
                    <label for="nama-dompet">Nama dompet</label>
                    <input
                        id="nama-dompet"
                        name="name"
                        type="text"
                        placeholder="Contoh: Dompet Utama"
                        maxlength="255"
                        value="{{ old('name') }}"
                        required
                    />
                </div>

                <div class="field">
                    <label for="mata-uang">Mata uang</label>
                    <select id="mata-uang" name="currency_code" required>
                        @foreach ($currencies as $currency)
                            <option value="{{ $currency->code }}" @selected(old('currency_code', $currencies->first()?->code) === $currency->code)>
                                {{ $currency->code }} — {{ $currency->name }} ({{ $currency->symbol }})
                            </option>
                        @endforeach
                    </select>
                </div>

                <div class="modal-actions">
                    <a class="btn" href="{{ $closeUrl }}">Batal</a>
                    <button class="btn btn--primary" type="submit">Simpan dompet</button>
                </div>
            </form>
        </div>
    </div>
@endif

@if (($modal ?? null) === 'tx' && $modalWallets->isNotEmpty())
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-transaksi-judul">
        <div class="modal-card">
            <div class="modal-head">
                <div>
                    <h2 id="modal-transaksi-judul">Tambah transaksi</h2>
                    <p>
                        @if (isset($fixedWallet) && $fixedWallet)
                            Catat transaksi pada {{ $fixedWallet->name }}.
                        @else
                            Catat pemasukan atau pengeluaran pada dompet.
                        @endif
                    </p>
                </div>
                <a class="icon-button" href="{{ $closeUrl }}" aria-label="Tutup">×</a>
            </div>

            <form action="{{ route('transactions.store') }}" method="POST">
                @csrf
                <input type="hidden" name="redirect_to" value="{{ $closeUrl }}" />

                @if ($errors->any())
                    <div class="alert alert-banner">{{ $errors->first() }}</div>
                @endif

                @if (isset($fixedWallet) && $fixedWallet)
                    <input type="hidden" name="wallet_id" value="{{ $fixedWallet->id }}" />
                @else
                    <div class="field">
                        <label for="dompet-transaksi">Dompet</label>
                        <select id="dompet-transaksi" name="wallet_id" required>
                            @foreach ($modalWallets as $w)
                                <option value="{{ $w->id }}" @selected((int) old('wallet_id', $modalWallets->first()?->id) === $w->id)>
                                    {{ $w->name }} — {{ $w->currency_code }}
                                </option>
                            @endforeach
                        </select>
                    </div>
                @endif

                <div class="field">
                    <label for="kategori">Kategori</label>
                    <select id="kategori" name="category_id" required>
                        @foreach ($categories as $cat)
                            <option value="{{ $cat->id }}" @selected((int) old('category_id', $categories->first()?->id) === $cat->id)>
                                {{ $cat->name }} ({{ $cat->type === 'INCOME' ? 'Pemasukan' : 'Pengeluaran' }})
                            </option>
                        @endforeach
                    </select>
                </div>

                <div class="field-row">
                    <div class="field">
                        <label for="jumlah">Jumlah</label>
                        <input
                            id="jumlah"
                            name="amount"
                            type="number"
                            min="1"
                            step="1"
                            placeholder="50000"
                            value="{{ old('amount') }}"
                            required
                        />
                    </div>
                    <div class="field">
                        <label for="tanggal">Tanggal</label>
                        <input
                            id="tanggal"
                            name="date"
                            type="date"
                            value="{{ old('date', $today) }}"
                            required
                        />
                    </div>
                </div>

                <div class="field">
                    <label for="catatan">Catatan <span class="muted">(opsional)</span></label>
                    <textarea
                        id="catatan"
                        name="note"
                        maxlength="255"
                        placeholder="Tambahkan keterangan singkat"
                    >{{ old('note') }}</textarea>
                </div>

                <div class="modal-actions">
                    <a class="btn" href="{{ $closeUrl }}">Batal</a>
                    <button class="btn btn--primary" type="submit">Simpan transaksi</button>
                </div>
            </form>
        </div>
    </div>
@endif

@if (($modal ?? null) === 'transfer' && $modalWallets->count() >= 2)
    @php
        $defaultFrom = (int) ($initialFromId ?? $modalWallets->first()->id);
        $defaultTo = (int) old(
            'to_wallet_id',
            $modalWallets->firstWhere('id', '!=', $defaultFrom)?->id ?? $defaultFrom
        );
    @endphp
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-transfer-judul">
        <div class="modal-card">
            <div class="modal-head">
                <div>
                    <h2 id="modal-transfer-judul">Transfer antar-dompet</h2>
                    <p>Dua transaksi akan dibuat: keluar dan masuk.</p>
                </div>
                <a class="icon-button" href="{{ $closeUrl }}" aria-label="Tutup">×</a>
            </div>

            <form action="{{ route('wallets.transfer') }}" method="POST">
                @csrf
                <input type="hidden" name="redirect_to" value="{{ $closeUrl }}" />

                @if ($errors->any())
                    <div class="alert alert-banner">{{ $errors->first() }}</div>
                @endif

                <div class="field">
                    <label for="dari">Dari dompet</label>
                    <select id="dari" name="from_wallet_id" required>
                        @foreach ($modalWallets as $w)
                            <option value="{{ $w->id }}" @selected((int) old('from_wallet_id', $defaultFrom) === $w->id)>
                                {{ $w->name }} — {{ Format::signedMoney($w->balance, $w->currency_code) }}
                            </option>
                        @endforeach
                    </select>
                </div>

                <div class="field">
                    <label for="ke">Ke dompet</label>
                    <select id="ke" name="to_wallet_id" required>
                        @foreach ($modalWallets as $w)
                            <option value="{{ $w->id }}" @selected($defaultTo === $w->id)>
                                {{ $w->name }} — {{ Format::signedMoney($w->balance, $w->currency_code) }}
                            </option>
                        @endforeach
                    </select>
                </div>

                <div class="field">
                    <label for="nominal">Nominal</label>
                    <input
                        id="nominal"
                        name="amount"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="250000"
                        value="{{ old('amount') }}"
                        required
                    />
                </div>

                <div class="modal-actions">
                    <a class="btn" href="{{ $closeUrl }}">Batal</a>
                    <button class="btn btn--primary" type="submit">Transfer</button>
                </div>
            </form>
        </div>
    </div>
@endif

@if (($modal ?? null) === 'edit' && isset($fixedWallet) && $fixedWallet)
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-edit-judul">
        <div class="modal-card">
            <div class="modal-head">
                <div>
                    <h2 id="modal-edit-judul">Edit dompet</h2>
                    <p>Kosongkan nama untuk menghapus dompet beserta transaksinya.</p>
                </div>
                <a class="icon-button" href="{{ $closeUrl }}" aria-label="Tutup">×</a>
            </div>

            <form action="{{ route('wallets.update', $fixedWallet) }}" method="POST">
                @csrf
                @method('PUT')
                <input type="hidden" name="month" value="{{ $month ?? now()->month }}" />
                <input type="hidden" name="year" value="{{ $year ?? now()->year }}" />

                @if ($errors->any())
                    <div class="alert alert-banner">{{ $errors->first() }}</div>
                @endif

                <div class="field">
                    <label for="edit-nama">Nama dompet</label>
                    <input
                        id="edit-nama"
                        name="name"
                        type="text"
                        maxlength="255"
                        value="{{ old('name', $fixedWallet->name) }}"
                    />
                </div>

                <div class="modal-actions">
                    <a class="btn" href="{{ $closeUrl }}">Batal</a>
                    <button class="btn btn--primary" type="submit">Simpan perubahan</button>
                </div>
            </form>
        </div>
    </div>
@endif

@if (($modal ?? null) === 'delete' && isset($fixedWallet) && $fixedWallet)
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-hapus-judul">
        <div class="modal-card">
            <div class="modal-head">
                <div>
                    <h2 id="modal-hapus-judul">Hapus dompet</h2>
                    <p>Tindakan ini tidak dapat dibatalkan.</p>
                </div>
                <a class="icon-button" href="{{ $closeUrl }}" aria-label="Tutup">×</a>
            </div>

            <p>
                Hapus dompet <strong>{{ $fixedWallet->name }}</strong> beserta semua transaksinya?
            </p>

            <form action="{{ route('wallets.destroy', $fixedWallet) }}" method="POST">
                @csrf
                @method('DELETE')

                <div class="modal-actions">
                    <a class="btn" href="{{ $closeUrl }}">Batal</a>
                    <button class="btn btn--danger" type="submit">Ya, hapus dompet</button>
                </div>
            </form>
        </div>
    </div>
@endif
