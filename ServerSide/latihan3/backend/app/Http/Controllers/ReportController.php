<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function summaryByCategory(Request $request, string $type)
    {
        $categoryTypes = [
            'expense' => 'EXPENSE',
            'income' => 'INCOME',
        ];

        abort_unless(isset($categoryTypes[$type]), 404);

        $request->validate([
            'month' => ['nullable', 'integer', 'between:1,12'],
            'year' => ['nullable', 'integer', 'between:2000,2100'],
        ]);

        $amounts = Transaction::query()
            ->whereHas('wallet', function ($q) use ($request) {
                $q->where('user_id', $request->user()->id);
            })
            ->whereHas('category', function ($q) use ($categoryTypes, $type) {
                $q->where('type', $categoryTypes[$type]);
            })
            ->when($request->filled('month'), function ($q) use ($request) {
                $q->whereMonth('date', $request->integer('month'));
            })
            ->when($request->filled('year'), function ($q) use ($request) {
                $q->whereYear('date', $request->integer('year'));
            })
            ->selectRaw('category_id, SUM(amount) as total')
            ->groupBy('category_id')
            ->with('category:id,name,icon,type')
            ->get()
            ->map(function ($row) {
                return [
                    'category_id' => $row->category_id,
                    'category' => $row->category,
                    'amount' => (int) $row->total,
                ];
        })
            ->values();

        return response()->json([
            'status' => 'success',
            'message' => ucfirst($type) . ' summary retrieved successfully',
            'data' => [
                'type' => $categoryTypes[$type],
                'month' => $request->integer('month') ?: null,
                'year' => $request->integer('year') ?: null,
                'summary' => $amounts,
            ],
        ]);
    }
}
