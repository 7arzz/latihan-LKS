<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Currency;
use App\Models\Transaction;
use App\Support\Format;
use Illuminate\Http\Request;
use Illuminate\View\View;

class OverviewController extends Controller
{
    public function index(Request $request): View
    {
        $now = now();
        $month = (int) $now->month;
        $year = (int) $now->year;

        $wallets = $request->user()
            ->wallets()
            ->with('currency')
            ->withPeriodStats($month, $year)
            ->orderBy('id')
            ->get();

        $transactions = Transaction::query()
            ->whereHas('wallet', fn ($q) => $q->where('user_id', $request->user()->id))
            ->with(['wallet', 'category'])
            ->orderByDesc('date')
            ->orderByDesc('id')
            ->limit(5)
            ->get();

        $currencies = Currency::orderBy('code')->get();
        $categories = Category::query()
            ->whereNotIn('name', ['Transfer Keluar', 'Transfer Masuk'])
            ->orderBy('type')
            ->orderBy('name')
            ->get();

        $modal = session('open_modal') ?? $request->query('modal');
        $transferFromId = (int) old('from_wallet_id', $request->query('from', $wallets->first()?->id ?? 0));

        return view('overview', [
            'wallets' => $wallets,
            'transactions' => $transactions,
            'currencies' => $currencies,
            'categories' => $categories,
            'monthName' => Format::MONTHS[$month],
            'currencyCount' => $wallets->pluck('currency_code')->unique()->count(),
            'modal' => $modal,
            'transferFromId' => $transferFromId,
            'firstWallet' => $wallets->first(),
        ]);
    }
}
