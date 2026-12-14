<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Wallet extends Model
{
    protected $fillable = ['user_id', 'name', 'currency_code'];

    protected $appends = ['balance'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function currency(): BelongsTo
    {
        return $this->belongsTo(Currency::class, 'currency_code', 'code');
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }

    public function scopeWithPeriodStats(Builder $query, int $month, int $year): Builder
    {
        return $query
            ->withSum([
                'transactions as total_income' => fn ($q) => $q->whereHas(
                    'category',
                    fn ($c) => $c->where('type', 'INCOME')
                ),
            ], 'amount')
            ->withSum([
                'transactions as total_expense' => fn ($q) => $q->whereHas(
                    'category',
                    fn ($c) => $c->where('type', 'EXPENSE')
                ),
            ], 'amount')
            ->withSum([
                'transactions as month_income' => fn ($q) => $q
                    ->whereMonth('date', $month)
                    ->whereYear('date', $year)
                    ->whereHas('category', fn ($c) => $c->where('type', 'INCOME')),
            ], 'amount')
            ->withSum([
                'transactions as month_expense' => fn ($q) => $q
                    ->whereMonth('date', $month)
                    ->whereYear('date', $year)
                    ->whereHas('category', fn ($c) => $c->where('type', 'EXPENSE')),
            ], 'amount')
            ->withCount([
                'transactions as month_tx_count' => fn ($q) => $q
                    ->whereMonth('date', $month)
                    ->whereYear('date', $year),
                'transactions as month_income_count' => fn ($q) => $q
                    ->whereMonth('date', $month)
                    ->whereYear('date', $year)
                    ->whereHas('category', fn ($c) => $c->where('type', 'INCOME')),
                'transactions as month_expense_count' => fn ($q) => $q
                    ->whereMonth('date', $month)
                    ->whereYear('date', $year)
                    ->whereHas('category', fn ($c) => $c->where('type', 'EXPENSE')),
            ]);
    }

    public function getBalanceAttribute(): int
    {
        if (array_key_exists('total_income', $this->attributes) && array_key_exists('total_expense', $this->attributes)) {
            return (int) ($this->attributes['total_income'] ?? 0) - (int) ($this->attributes['total_expense'] ?? 0);
        }

        $income = $this->transactions()
            ->whereHas('category', fn ($q) => $q->where('type', 'INCOME'))
            ->sum('amount');

        $expense = $this->transactions()
            ->whereHas('category', fn ($q) => $q->where('type', 'EXPENSE'))
            ->sum('amount');

        return (int) $income - (int) $expense;
    }
}
