<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Class Transaction
 *
 * @property $id
 * @property $wallet_id
 * @property $category_id
 * @property $amount
 * @property $date
 * @property $note
 * @property $created_at
 * @property $updated_at
 *
 * @property Category $category
 * @property Wallet $wallet
 * @package App
 * @mixin \Illuminate\Database\Eloquent\Builder
 */
class Transaction extends Model
{
    
    protected $perPage = 20;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = ['wallet_id', 'category_id', 'amount', 'date', 'note'];

    protected $casts = [
        'amount' => 'integer',
        'date' => 'date:Y-m-d',
    ];


    /**
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function category()
    {
        return $this->belongsTo(\App\Models\Category::class, 'category_id', 'id');
    }
    
    /**
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function wallet()
    {
        return $this->belongsTo(\App\Models\Wallet::class, 'wallet_id', 'id');
    }
    
}
