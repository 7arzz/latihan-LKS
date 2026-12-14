<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wallet extends Model
{
    protected $fillable = ['user_id', 'name', 'currency_code'];

    protected $appends = ['balance'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function currency()
    {
        return $this->belongsTo(Currency::class, 'currency_code', 'code');
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    public function getBalanceAttribute(): int
    {
        $income = $this->transactions()
            ->whereHas('category', fn ($q) => $q->where('type', 'INCOME'))
            ->sum('amount');

        $expense = $this->transactions()
            ->whereHas('category', fn ($q) => $q->where('type', 'EXPENSE'))
            ->sum('amount');

        return (int) $income - (int) $expense;
    }
}
