<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use Illuminate\Http\Request;

class WalletController extends Controller
{
    public function index(Request $request)
    {
        $wallets = $request->user()->wallets()
            ->with('currency')
            ->orderBy('name')
            ->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Wallets retrieved successfully',
            'data' => $wallets,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'currency_code' => ['required', 'string', 'exists:currencies,code'],
        ]);

        $wallet = $request->user()->wallets()->create($data);
        $wallet->load('currency');

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet created successfully',
            'data' => $wallet,
        ], 201);
    }

    public function show(Request $request, int $id)
    {
        $wallet = $this->ownedWallet($request, $id);

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet retrieved successfully',
            'data' => $wallet->load('currency'),
        ]);
    }

    public function update(Request $request, int $id)
    {
        $wallet = $this->ownedWallet($request, $id);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
        ]);

        $wallet->update($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet updated successfully',
            'data' => $wallet->load('currency'),
        ]);
    }

    public function destroy(Request $request, int $id)
    {
        $wallet = $this->ownedWallet($request, $id);
        $wallet->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Wallet deleted successfully',
        ]);
    }

    private function ownedWallet(Request $request, int $id): Wallet
    {
        $wallet = Wallet::with('currency')->findOrFail($id);

        abort_if(
            $wallet->user_id !== $request->user()->id,
            403,
            'Forbidden access'
        );

        return $wallet;
    }
}
