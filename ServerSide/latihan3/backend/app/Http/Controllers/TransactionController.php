<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'month' => ['nullable', 'integer', 'between:1,12'],
            'year' => ['nullable', 'integer', 'between:2000,2100'],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $query = Transaction::query()
            ->whereHas('wallet', function ($q) use ($request) {
                $q->where('user_id', $request->user()->id);
            })
            ->with([
                'wallet:id,name,currency_code',
                'category:id,name,type,icon',
            ])
            ->orderByDesc('date')
            ->orderByDesc('id');

        if ($request->filled('month')) {
            $query->whereMonth('date', $request->integer('month'));
        }

        if ($request->filled('year')) {
            $query->whereYear('date', $request->integer('year'));
        }

        $transactions = $query->paginate(
            $request->integer('per_page', 25)
        );

        return response()->json([
            'status' => 'success',
            'message' => 'Transactions retrieved successfully',
            'data' => $transactions->items(),
            'meta' => [
                'current_page' => $transactions->currentPage(),
                'last_page' => $transactions->lastPage(),
                'per_page' => $transactions->perPage(),
                'total' => $transactions->total(),
            ],
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'wallet_id' => [
                'required',
                'integer',
                Rule::exists('wallets', 'id')->where(
                    fn ($q) => $q->where('user_id', $request->user()->id)
                ),
            ],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'amount' => ['required', 'integer', 'min:1'],
            'date' => ['required', 'date_format:Y-m-d'],
            'note' => ['nullable', 'string', 'max:1000'],
        ]);

        $transaction = Transaction::create($data);
        $transaction->load(['wallet:id,name,currency_code', 'category']);

        return response()->json([
            'status' => 'success',
            'message' => 'Transaction created successfully',
            'data' => $transaction,
        ], 201);
    }

    public function show(Request $request, int $id)
    {
        $transaction = $this->ownedTransaction($request, $id);

        return response()->json([
            'status' => 'success',
            'message' => 'Transaction retrieved successfully',
            'data' => $transaction,
        ]);
    }

    public function update(Request $request, int $id)
    {
        $transaction = $this->ownedTransaction($request, $id);

        $data = $request->validate([
            'category_id' => ['sometimes', 'required', 'integer', 'exists:categories,id'],
            'amount' => ['sometimes', 'required', 'integer', 'min:1'],
            'date' => ['sometimes', 'required', 'date_format:Y-m-d'],
            'note' => ['sometimes', 'nullable', 'string', 'max:1000'],
        ]);

        $transaction->update($data);
        $transaction->load(['wallet:id,name,currency_code', 'category']);

        return response()->json([
            'status' => 'success',
            'message' => 'Transaction updated successfully',
            'data' => $transaction,
        ]);
    }

    public function destroy(Request $request, int $id)
    {
        $transaction = $this->ownedTransaction($request, $id);
        $transaction->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Transaction deleted successfully',
        ]);
    }

    private function ownedTransaction(Request $request, int $id): Transaction
    {
        $transaction = Transaction::with([
            'wallet:id,name,currency_code,user_id',
            'category:id,name,type,icon',
        ])->findOrFail($id);

        abort_if(
            $transaction->wallet->user_id !== $request->user()->id,
            403,
            'Forbidden access'
        );

        return $transaction;
    }
}