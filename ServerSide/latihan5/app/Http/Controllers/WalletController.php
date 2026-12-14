<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Transaction;
use App\Models\Wallet;
use App\Support\Format;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class WalletController extends Controller
{
    public function show(Request $request, Wallet $wallet): View
    {
        abort_if($wallet->user_id !== $request->user()->id, 403);

        $currentYear = (int) now()->year;
        $month = max(1, min(12, (int) $request->query('month', now()->month)));
        $year = max(2000, min(2100, (int) $request->query('year', $currentYear)));

        $allWallets = $request->user()
            ->wallets()
            ->with('currency')
            ->withPeriodStats($month, $year)
            ->orderBy('id')
            ->get();

        $wallet = $allWallets->firstWhere('id', $wallet->id) ?? $wallet->load('currency');

        $transactions = $wallet->transactions()
            ->with('category')
            ->whereMonth('date', $month)
            ->whereYear('date', $year)
            ->orderByDesc('date')
            ->orderByDesc('id')
            ->get();

        $monthIncome = (int) ($wallet->month_income ?? 0);
        $monthExpense = (int) ($wallet->month_expense ?? 0);

        $chart = $transactions
            ->filter(fn (Transaction $tx) => $tx->category?->type === 'EXPENSE')
            ->groupBy(fn (Transaction $tx) => $tx->category->name)
            ->map(function ($items, string $name) use ($monthExpense) {
                $total = (int) $items->sum('amount');
                $percent = $monthExpense > 0 ? (int) round(($total / $monthExpense) * 100) : 0;

                return [
                    'name' => $name,
                    'total' => $total,
                    'percent' => $percent,
                ];
            })
            ->sortByDesc('total')
            ->values();

        $categories = Category::query()
            ->whereNotIn('name', ['Transfer Keluar', 'Transfer Masuk'])
            ->orderBy('type')
            ->orderBy('name')
            ->get();

        $years = collect([$currentYear, $currentYear - 1, $currentYear - 2, $year])
            ->unique()
            ->sortDesc()
            ->values();

        $modal = session('open_modal') ?? $request->query('modal');

        return view('wallets.show', [
            'wallet' => $wallet,
            'allWallets' => $allWallets,
            'firstWallet' => $allWallets->first(),
            'transactions' => $transactions,
            'categories' => $categories,
            'month' => $month,
            'year' => $year,
            'years' => $years,
            'months' => Format::MONTHS,
            'barColors' => Format::BAR_COLORS,
            'monthIncome' => $monthIncome,
            'monthExpense' => $monthExpense,
            'net' => $monthIncome - $monthExpense,
            'chart' => $chart,
            'modal' => $modal,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255'],
            'currency_code' => ['required', 'string', 'exists:currencies,code'],
        ], [
            'name.required' => 'Nama dompet wajib diisi.',
            'currency_code.required' => 'Mata uang wajib dipilih.',
            'currency_code.exists' => 'Mata uang tidak valid.',
        ]);

        if ($validator->fails()) {
            return redirect()
                ->route('overview', ['modal' => 'wallet'])
                ->withErrors($validator)
                ->withInput();
        }

        $request->user()->wallets()->create($validator->validated());

        return redirect()
            ->route('overview')
            ->with('status', 'Dompet berhasil ditambahkan.');
    }

    public function update(Request $request, Wallet $wallet): RedirectResponse
    {
        abort_if($wallet->user_id !== $request->user()->id, 403);

        $validator = Validator::make($request->all(), [
            'name' => ['nullable', 'string', 'max:255'],
        ]);

        if ($validator->fails()) {
            return redirect()
                ->route('wallets.show', [
                    'wallet' => $wallet->id,
                    'month' => $request->input('month', now()->month),
                    'year' => $request->input('year', now()->year),
                    'modal' => 'edit',
                ])
                ->withErrors($validator)
                ->withInput();
        }

        $name = trim((string) $request->input('name', ''));

        if ($name === '') {
            $wallet->delete();

            return redirect()
                ->route('overview')
                ->with('status', 'Dompet beserta transaksinya berhasil dihapus.');
        }

        $wallet->update(['name' => $name]);

        return redirect()
            ->route('wallets.show', [
                'wallet' => $wallet->id,
                'month' => $request->input('month', now()->month),
                'year' => $request->input('year', now()->year),
            ])
            ->with('status', 'Nama dompet berhasil diperbarui.');
    }

    public function destroy(Request $request, Wallet $wallet): RedirectResponse
    {
        abort_if($wallet->user_id !== $request->user()->id, 403);

        $wallet->delete();

        return redirect()
            ->route('overview')
            ->with('status', 'Dompet berhasil dihapus.');
    }

    public function transfer(Request $request): RedirectResponse
    {
        $userId = $request->user()->id;

        $validator = Validator::make($request->all(), [
            'from_wallet_id' => [
                'required',
                'integer',
                Rule::exists('wallets', 'id')->where(fn ($q) => $q->where('user_id', $userId)),
            ],
            'to_wallet_id' => [
                'required',
                'integer',
                'different:from_wallet_id',
                Rule::exists('wallets', 'id')->where(fn ($q) => $q->where('user_id', $userId)),
            ],
            'amount' => ['required', 'integer', 'min:1'],
        ], [
            'from_wallet_id.required' => 'Dompet asal wajib dipilih.',
            'to_wallet_id.required' => 'Dompet tujuan wajib dipilih.',
            'to_wallet_id.different' => 'Dompet tujuan harus berbeda dengan dompet asal.',
            'amount.required' => 'Nominal transfer wajib diisi.',
            'amount.min' => 'Nominal transfer minimal 1.',
        ]);

        $redirectUrl = $this->safeRedirectUrl($request);

        if ($validator->fails()) {
            return redirect($redirectUrl)
                ->with('open_modal', 'transfer')
                ->withErrors($validator)
                ->withInput();
        }

        $data = $validator->validated();
        $fromWallet = Wallet::where('user_id', $userId)->findOrFail($data['from_wallet_id']);
        $toWallet = Wallet::where('user_id', $userId)->findOrFail($data['to_wallet_id']);

        DB::transaction(function () use ($fromWallet, $toWallet, $data) {
            $outCategory = Category::firstOrCreate(
                ['name' => 'Transfer Keluar', 'type' => 'EXPENSE'],
                ['icon' => 'arrow-up']
            );

            $inCategory = Category::firstOrCreate(
                ['name' => 'Transfer Masuk', 'type' => 'INCOME'],
                ['icon' => 'arrow-down']
            );

            $today = now()->toDateString();

            Transaction::create([
                'wallet_id' => $fromWallet->id,
                'category_id' => $outCategory->id,
                'amount' => $data['amount'],
                'date' => $today,
                'note' => "Transfer ke {$toWallet->name}",
            ]);

            Transaction::create([
                'wallet_id' => $toWallet->id,
                'category_id' => $inCategory->id,
                'amount' => $data['amount'],
                'date' => $today,
                'note' => "Transfer dari {$fromWallet->name}",
            ]);
        });

        return redirect($redirectUrl)
            ->with('status', 'Transfer antar-dompet berhasil dicatat.');
    }

    private function safeRedirectUrl(Request $request): string
    {
        $target = (string) $request->input('redirect_to', '');
        if ($target !== '' && str_starts_with($target, '/')) {
            return $target;
        }

        return route('overview', [], false);
    }
}
