<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class TransactionController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $userId = $request->user()->id;

        $validator = Validator::make($request->all(), [
            'wallet_id' => [
                'required',
                'integer',
                Rule::exists('wallets', 'id')->where(fn ($q) => $q->where('user_id', $userId)),
            ],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'amount' => ['required', 'integer', 'min:1'],
            'date' => ['required', 'date_format:Y-m-d'],
            'note' => ['nullable', 'string', 'max:255'],
        ], [
            'wallet_id.required' => 'Dompet wajib dipilih.',
            'wallet_id.exists' => 'Dompet tidak valid.',
            'category_id.required' => 'Kategori wajib dipilih.',
            'category_id.exists' => 'Kategori tidak valid.',
            'amount.required' => 'Jumlah wajib diisi.',
            'amount.min' => 'Jumlah minimal 1.',
            'date.required' => 'Tanggal wajib diisi.',
            'date.date_format' => 'Format tanggal harus YYYY-MM-DD.',
        ]);

        $redirectUrl = $this->safeRedirectUrl($request);

        if ($validator->fails()) {
            return redirect($redirectUrl)
                ->with('open_modal', 'tx')
                ->withErrors($validator)
                ->withInput();
        }

        Transaction::create($validator->validated());

        return redirect($redirectUrl)
            ->with('status', 'Transaksi berhasil disimpan.');
    }

    public function destroy(Request $request, Transaction $transaction): RedirectResponse
    {
        $transaction->load('wallet');

        abort_if($transaction->wallet->user_id !== $request->user()->id, 403);

        $walletId = $transaction->wallet_id;
        $transaction->delete();

        $target = (string) $request->input('redirect_to', '');
        if ($target !== '' && str_starts_with($target, '/')) {
            return redirect($target)->with('status', 'Transaksi berhasil dihapus.');
        }

        return redirect()
            ->route('wallets.show', $walletId)
            ->with('status', 'Transaksi berhasil dihapus.');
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
