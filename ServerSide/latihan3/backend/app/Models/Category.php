<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Override;

class Category extends Model
{
    protected $fillable = [
        'name', 'icon', 'type'
    ];

    public function transactions(){
        return $this->hasMany(Transaction::class);
    }
}
